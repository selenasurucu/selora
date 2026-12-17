package com.selora.backend.dto;

import com.selora.backend.entity.User;

//firebaseUid is not sent to the frontend
public record UserResponse(Long id, String email, String fullName, String role) {

    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getEmail(), u.getFullName(), u.getRole().name());
    }
}
