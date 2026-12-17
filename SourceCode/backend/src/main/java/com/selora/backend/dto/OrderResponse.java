package com.selora.backend.dto;

import com.selora.backend.entity.Order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

//used in the order history page
public record OrderResponse(
        Long id,
        LocalDateTime orderDate,
        BigDecimal totalPrice,
        List<OrderItemResponse> items
) {
    public static OrderResponse from(Order o) {
        List<OrderItemResponse> items = o.getItems().stream()
                .map(OrderItemResponse::from)
                .toList();
        return new OrderResponse(o.getId(), o.getOrderDate(), o.getTotalPrice(), items);
    }
}