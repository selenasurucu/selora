package com.selora.backend.dto;

import java.time.LocalDateTime;

//same error format for every error in the api
public record ErrorResponse(int status, String message, LocalDateTime time) {
}
