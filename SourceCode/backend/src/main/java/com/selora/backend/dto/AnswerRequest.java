package com.selora.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

//answer written by the admin
public record AnswerRequest(
        @NotBlank(message = "Answer can not be empty")
        @Size(max = 1000, message = "Answer can be at most 1000 characters") String answerText
) {
}