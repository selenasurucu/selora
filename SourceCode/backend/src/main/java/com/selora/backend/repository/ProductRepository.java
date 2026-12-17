package com.selora.backend.repository;

import com.selora.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    //newest products first
    List<Product> findAllByOrderByIdDesc();
}