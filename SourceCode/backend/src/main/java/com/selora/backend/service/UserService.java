package com.selora.backend.service;

import com.selora.backend.dto.UserResponse;
import com.selora.backend.entity.User;
import com.selora.backend.exception.ResourceNotFoundException;
import com.selora.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    //called after firebase login, creates the user in our database if it is the first time
    @Transactional
    public UserResponse syncUser(String firebaseUid, String email, String fullName) {
        User user = userRepository.findByFirebaseUid(firebaseUid).orElseGet(() -> {
            User newUser = new User();
            newUser.setFirebaseUid(firebaseUid);
            newUser.setEmail(email);
            return newUser;
        });

        if (fullName != null && !fullName.isBlank()) {
            user.setFullName(fullName);
        }

        return UserResponse.from(userRepository.save(user));
    }

    public User getByFirebaseUid(String firebaseUid) {
        return userRepository.findByFirebaseUid(firebaseUid)
                .orElseThrow(() -> new ResourceNotFoundException("User not found, please login again"));
    }

    public UserResponse getMe(String firebaseUid) {
        return UserResponse.from(getByFirebaseUid(firebaseUid));
    }
}
