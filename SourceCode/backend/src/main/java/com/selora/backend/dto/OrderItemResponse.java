package com.selora.backend.dto;

import com.selora.backend.entity.OrderItem;

import java.math.BigDecimal;

public record OrderItemResponse(
        Long productId,
        String productName,
        String brand,
        String imageUrl,
        Integer quantity,
        BigDecimal unitPrice
) {
    public static OrderItemResponse from(OrderItem item) {
        return new OrderItemResponse(item.getProduct().getId(), item.getProduct().getName(),
                item.getProduct().getBrand(), item.getProduct().getImageUrl(),
                item.getQuantity(), item.getUnitPrice());
    }
}