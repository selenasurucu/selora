package com.selora.backend.controller;

import com.selora.backend.dto.ProductResponse;
import com.selora.backend.dto.QuestionRequest;
import com.selora.backend.dto.QuestionResponse;
import com.selora.backend.service.ProductService;
import com.selora.backend.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final QuestionService questionService;

    @GetMapping
    public List<ProductResponse> getAll() {
        return productService.getAll();
    }

    @GetMapping("/{id}")
    public ProductResponse getById(@PathVariable Long id) {
        return productService.getById(id);
    }

    @GetMapping("/{id}/questions")
    public List<QuestionResponse> getQuestions(@PathVariable Long id) {
        return questionService.getByProduct(id);
    }

    //user must be logged in to ask a question
    @PostMapping("/{id}/questions")
    @ResponseStatus(HttpStatus.CREATED)
    public QuestionResponse askQuestion(@PathVariable Long id,
                                        @Valid @RequestBody QuestionRequest request,
                                        @AuthenticationPrincipal Jwt jwt) {
        return questionService.ask(jwt.getSubject(), id, request);
    }
}
