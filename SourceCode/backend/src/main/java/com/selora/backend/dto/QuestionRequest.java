package com.selora.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

//question written by the user
public record QuestionRequest(
        @NotBlank(message = "Question can not be empty")
        @Size(max = 1000, message = "Question can be at most 1000 characters") String questionText
) {
}
