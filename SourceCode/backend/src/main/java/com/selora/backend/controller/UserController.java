package com.selora.backend.controller;

import com.selora.backend.dto.UserResponse;
import com.selora.backend.dto.UserSyncRequest;
import com.selora.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    //frontend calls this right after firebase login or register
    @PostMapping("/sync")
    public UserResponse sync(@RequestBody UserSyncRequest request,
                             @AuthenticationPrincipal Jwt jwt) {
        String email = jwt.getClaimAsString("email");
        return userService.syncUser(jwt.getSubject(), email, request.fullName());
    }

    @GetMapping("/me")
    public UserResponse me(@AuthenticationPrincipal Jwt jwt) {
        return userService.getMe(jwt.getSubject());
    }
}