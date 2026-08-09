package com.example.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    private final OAuth2LoginSuccessHandler successHandler;

    public SecurityConfig(
            OAuth2LoginSuccessHandler successHandler
    ) {
        this.successHandler = successHandler;
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .cors(Customizer.withDefaults())

            .authorizeHttpRequests(auth -> auth

                // Login and Register
                .requestMatchers(
                    "/api/login",
                    "/api/register"
                ).permitAll()

                // Quiz questions
                .requestMatchers(
                    "/api/questions/**"
                ).permitAll()

                // Quiz results
                .requestMatchers(
                    "/api/results/**"
                ).permitAll()

                // Google OAuth
                .requestMatchers(
                    "/oauth2/**",
                    "/login/**"
                ).permitAll()

                // Everything else
                .anyRequest().authenticated()
            )

            .oauth2Login(oauth -> oauth
                .successHandler(successHandler)
            );

        return http.build();
    }
}