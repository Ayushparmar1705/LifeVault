package com.lifevault.identity.service;

import com.lifevault.identity.dto.RegisterRequest;
import com.lifevault.identity.dto.RegisterResponse;
import com.lifevault.identity.entity.User;
import com.lifevault.identity.exception.EmailAlreadyExistsException;
import com.lifevault.identity.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        String normalizedEmail = normalizeEmail(request.email());
        String trimmedName = request.fullName().trim();

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new EmailAlreadyExistsException();
        }

        String passwordHash = passwordEncoder.encode(request.password());
        User user = User.register(normalizedEmail, passwordHash, trimmedName);

        try {
            User saved = userRepository.saveAndFlush(user);
            log.info("Registered new user id={}", saved.getId());
            return RegisterResponse.from(saved);
        } catch (DataIntegrityViolationException ex) {
            throw new EmailAlreadyExistsException();
        }
    }

    static String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
