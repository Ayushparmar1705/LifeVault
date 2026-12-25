package com.lifevault.identity.service;

import com.lifevault.identity.dto.RegisterRequest;
import com.lifevault.identity.dto.RegisterResponse;
import com.lifevault.identity.entity.User;
import com.lifevault.identity.entity.UserStatus;
import com.lifevault.identity.exception.EmailAlreadyExistsException;
import com.lifevault.identity.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    private PasswordEncoder passwordEncoder;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder(12);
        authService = new AuthService(userRepository, passwordEncoder);
    }

    @Test
    void registerNormalizesEmailAndStoresAdaptiveHash() {
        RegisterRequest request = new RegisterRequest("  Alice.Smith@Example.COM  ", "StrongPass!123", "  Alice Smith  ");
        when(userRepository.existsByEmail("alice.smith@example.com")).thenReturn(false);
        when(userRepository.saveAndFlush(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        RegisterResponse response = authService.register(request);

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).saveAndFlush(captor.capture());
        User saved = captor.getValue();

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getEmail()).isEqualTo("alice.smith@example.com");
        assertThat(saved.getFullName()).isEqualTo("Alice Smith");
        assertThat(saved.getStatus()).isEqualTo(UserStatus.PENDING_VERIFICATION);
        assertThat(saved.isEmailVerified()).isFalse();
        assertThat(saved.getPasswordHash()).isNotEqualTo("StrongPass!123");
        assertThat(saved.getPasswordHash()).startsWith("$2a$12$");
        assertThat(passwordEncoder.matches("StrongPass!123", saved.getPasswordHash())).isTrue();

        assertThat(response.id()).isEqualTo(saved.getId());
        assertThat(response.email()).isEqualTo("alice.smith@example.com");
        assertThat(response.fullName()).isEqualTo("Alice Smith");
        assertThat(response.status()).isEqualTo(UserStatus.PENDING_VERIFICATION);
        assertThat(response.emailVerified()).isFalse();
    }

    @Test
    void registerThrowsConflictWhenEmailAlreadyExists() {
        RegisterRequest request = new RegisterRequest("ALICE@example.com", "StrongPass!123", "Alice");
        when(userRepository.existsByEmail("alice@example.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.register(request))
                .isInstanceOf(EmailAlreadyExistsException.class);

        verify(userRepository, never()).saveAndFlush(any(User.class));
    }

    @Test
    void registerTranslatesUniqueConstraintRaceToConflict() {
        RegisterRequest request = new RegisterRequest("alice@example.com", "StrongPass!123", "Alice");
        when(userRepository.existsByEmail("alice@example.com")).thenReturn(false);
        when(userRepository.saveAndFlush(any(User.class)))
                .thenThrow(new DataIntegrityViolationException("uk_users_email"));

        assertThatThrownBy(() -> authService.register(request))
                .isInstanceOf(EmailAlreadyExistsException.class);
    }
}
