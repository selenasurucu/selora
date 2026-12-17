package com.selora.backend.repository;

import com.selora.backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    //order history of a user, newest first
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);
}
