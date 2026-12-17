package com.selora.backend.repository;

import com.selora.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    //find the user with the uid coming from firebase token
    Optional<User> findByFirebaseUid(String firebaseUid);
}