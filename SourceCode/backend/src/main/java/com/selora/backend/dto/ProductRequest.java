package com.selora.backend.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

//data sent by admin when adding a new product
public record ProductRequest(
        @NotBlank(message = "Product name is required") String name,
        @NotBlank(message = "Brand is required") String brand,
        @NotBlank(message = "Category is required") String category,
        @Size(max = 1000, message = "Description can be at most 1000 characters") String description,
        @NotNull(message = "Price is required")
        @DecimalMin(value = "0.01", message = "Price must be greater than 0") BigDecimal price,
        @NotNull(message = "Stock is required")
        @Min(value = 0, message = "Stock can not be negative") Integer stock,
        @Size(max = 500) String imageUrl
) {
}