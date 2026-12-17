package com.selora.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

//used in admin stock tab
public record StockUpdateRequest(
        @NotNull(message = "Stock is required")
        @Min(value = 0, message = "Stock can not be negative") Integer stock
) {
}