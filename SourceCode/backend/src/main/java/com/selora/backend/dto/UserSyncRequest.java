package com.selora.backend.dto;

//sent after firebase login or register, full name is needed on first register
public record UserSyncRequest(String fullName) {
}
