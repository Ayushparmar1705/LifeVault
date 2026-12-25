package com.lifevault.identity.dto;

import com.lifevault.identity.entity.User;
import com.lifevault.identity.entity.UserStatus;

import java.time.Instant;
import java.util.UUID;

public record RegisterResponse(
        UUID id,
        String email,
        String fullName,
        UserStatus status,
        boolean emailVerified,
        Instant createdAt
) {
    public static RegisterResponse from(User user) {
        return new RegisterResponse(
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                user.getStatus(),
                user.isEmailVerified(),
                user.getCreatedAt()
        );
    }
}
