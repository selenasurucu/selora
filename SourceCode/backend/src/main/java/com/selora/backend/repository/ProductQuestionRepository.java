package com.selora.backend.repository;

import com.selora.backend.entity.ProductQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductQuestionRepository extends JpaRepository<ProductQuestion, Long> {

    //questions shown on the product detail page
    List<ProductQuestion> findByProductIdOrderByAskedAtDesc(Long productId);

    //all questions for the admin panel
    List<ProductQuestion> findAllByOrderByAskedAtDesc();
}
