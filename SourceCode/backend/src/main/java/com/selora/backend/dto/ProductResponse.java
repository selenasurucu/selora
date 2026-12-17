package com.selora.backend.dto;

import com.selora.backend.entity.Product;

import java.math.BigDecimal;

//product data sent to the frontend
public record ProductResponse(
        Long id,
        String name,
        String brand,
        String category,
        String description,
        BigDecimal price,
        Integer stock,
        String imageUrl
) {
    //converts entity to dto
    public static ProductResponse from(Product p) {
        return new ProductResponse(p.getId(), p.getName(), p.getBrand(), p.getCategory(),
                p.getDescription(), p.getPrice(), p.getStock(), p.getImageUrl());
    }
}
