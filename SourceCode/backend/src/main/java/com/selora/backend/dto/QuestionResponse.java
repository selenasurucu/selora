package com.selora.backend.dto;

import com.selora.backend.entity.ProductQuestion;

import java.time.LocalDateTime;

public record QuestionResponse(
        Long id,
        Long productId,
        String productName,
        String userName,
        String questionText,
        String answerText,
        LocalDateTime askedAt,
        LocalDateTime answeredAt
) {
    public static QuestionResponse from(ProductQuestion q) {
        return new QuestionResponse(q.getId(), q.getProduct().getId(), q.getProduct().getName(),
                q.getUser().getFullName(), q.getQuestionText(), q.getAnswerText(),
                q.getAskedAt(), q.getAnsweredAt());
    }
}