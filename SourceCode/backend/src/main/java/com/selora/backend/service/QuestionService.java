package com.selora.backend.service;

import com.selora.backend.dto.AnswerRequest;
import com.selora.backend.dto.QuestionRequest;
import com.selora.backend.dto.QuestionResponse;
import com.selora.backend.entity.ProductQuestion;
import com.selora.backend.exception.ResourceNotFoundException;
import com.selora.backend.repository.ProductQuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final ProductQuestionRepository questionRepository;
    private final ProductService productService;
    private final UserService userService;

    @Transactional(readOnly = true)
    public List<QuestionResponse> getByProduct(Long productId) {
        return questionRepository.findByProductIdOrderByAskedAtDesc(productId).stream()
                .map(QuestionResponse::from)
                .toList();
    }

    @Transactional
    public QuestionResponse ask(String firebaseUid, Long productId, QuestionRequest request) {
        ProductQuestion question = new ProductQuestion();
        question.setProduct(productService.findProduct(productId));
        question.setUser(userService.getByFirebaseUid(firebaseUid));
        question.setQuestionText(request.questionText());
        return QuestionResponse.from(questionRepository.save(question));
    }

    //admin panel list
    @Transactional(readOnly = true)
    public List<QuestionResponse> getAll() {
        return questionRepository.findAllByOrderByAskedAtDesc().stream()
                .map(QuestionResponse::from)
                .toList();
    }

    @Transactional
    public QuestionResponse answer(Long questionId, AnswerRequest request) {
        ProductQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));
        question.setAnswerText(request.answerText());
        question.setAnsweredAt(LocalDateTime.now());
        return QuestionResponse.from(questionRepository.save(question));
    }
}