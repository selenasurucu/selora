package com.selora.backend.controller;

import com.selora.backend.dto.*;
import com.selora.backend.service.ProductService;
import com.selora.backend.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

//all endpoints here are only for ADMIN role (see SecurityConfig)
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ProductService productService;
    private final QuestionService questionService;

    //add product tab
    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse addProduct(@Valid @RequestBody ProductRequest request) {
        return productService.create(request);
    }

    //stock tab
    @PutMapping("/products/{id}/stock")
    public ProductResponse updateStock(@PathVariable Long id,
                                       @Valid @RequestBody StockUpdateRequest request) {
        return productService.updateStock(id, request.stock());
    }

    //messages tab
    @GetMapping("/questions")
    public List<QuestionResponse> getQuestions() {
        return questionService.getAll();
    }

    @PutMapping("/questions/{id}/answer")
    public QuestionResponse answer(@PathVariable Long id,
                                   @Valid @RequestBody AnswerRequest request) {
        return questionService.answer(id, request);
    }
}