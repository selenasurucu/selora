package com.selora.backend.service;

import com.selora.backend.dto.ProductRequest;
import com.selora.backend.dto.ProductResponse;
import com.selora.backend.entity.Product;
import com.selora.backend.exception.ResourceNotFoundException;
import com.selora.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public List<ProductResponse> getAll() {
        return productRepository.findAllByOrderByIdDesc().stream()
                .map(ProductResponse::from)
                .toList();
    }

    public ProductResponse getById(Long id) {
        return ProductResponse.from(findProduct(id));
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        Product product = new Product();
        product.setName(request.name());
        product.setBrand(request.brand());
        product.setCategory(request.category());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setStock(request.stock());
        product.setImageUrl(request.imageUrl());
        return ProductResponse.from(productRepository.save(product));
    }

    @Transactional
    public ProductResponse updateStock(Long id, Integer stock) {
        Product product = findProduct(id);
        product.setStock(stock);
        return ProductResponse.from(productRepository.save(product));
    }

    //also used by other services
    public Product findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }
}