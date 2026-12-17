package com.selora.backend.service;

import com.selora.backend.dto.OrderItemRequest;
import com.selora.backend.dto.OrderRequest;
import com.selora.backend.dto.OrderResponse;
import com.selora.backend.entity.Order;
import com.selora.backend.entity.OrderItem;
import com.selora.backend.entity.Product;
import com.selora.backend.entity.User;
import com.selora.backend.exception.BadRequestException;
import com.selora.backend.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductService productService;
    private final UserService userService;

    //if one product has not enough stock, nothing is saved because of @Transactional
    @Transactional
    public OrderResponse createOrder(String firebaseUid, OrderRequest request) {
        User user = userService.getByFirebaseUid(firebaseUid);

        Order order = new Order();
        order.setUser(user);
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemRequest : request.items()) {
            Product product = productService.findProduct(itemRequest.productId());

            if (product.getStock() < itemRequest.quantity()) {
                throw new BadRequestException("Not enough stock for " + product.getName());
            }

            //decrease the stock
            product.setStock(product.getStock() - itemRequest.quantity());

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(itemRequest.quantity());
            item.setUnitPrice(product.getPrice());
            order.getItems().add(item);

            //total = total + price * quantity
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(itemRequest.quantity())));
        }

        order.setTotalPrice(total);
        return OrderResponse.from(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(String firebaseUid) {
        User user = userService.getByFirebaseUid(firebaseUid);
        return orderRepository.findByUserIdOrderByOrderDateDesc(user.getId()).stream()
                .map(OrderResponse::from)
                .toList();
    }
}