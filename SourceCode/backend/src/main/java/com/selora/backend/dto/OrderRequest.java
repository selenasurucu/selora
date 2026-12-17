package com.selora.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

//cart content sent when user clicks buy
public record OrderRequest(
        @NotEmpty(message = "Cart is empty") List<@Valid OrderItemRequest> items
) {
}