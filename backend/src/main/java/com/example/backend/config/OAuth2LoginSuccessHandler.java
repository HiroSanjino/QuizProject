package com.example.backend.config;

import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

@Component
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;

    public OAuth2LoginSuccessHandler(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication)
            throws IOException, ServletException {

        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();

        System.out.println("OAuth Attributes: " + oauthUser.getAttributes());

        String googleName = (String) oauthUser.getAttributes().get("name");
        String googleEmail = (String) oauthUser.getAttributes().get("email");

        Optional<User> existingUser = userRepository.findByEmail(googleEmail);

        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            user = new User();
            user.setUsername(googleName);
            user.setEmail(googleEmail);
            user.setPassword(null); // Google users don't use a local password

            user = userRepository.save(user);
        }

        String redirectUrl =
                "http://localhost:5173/oauth-success"
                        + "?name=" + URLEncoder.encode(user.getUsername(), StandardCharsets.UTF_8)
                        + "&email=" + URLEncoder.encode(user.getEmail(), StandardCharsets.UTF_8);
        
        System.out.println("Redirect URL: " + redirectUrl);
        response.sendRedirect(redirectUrl);
    }
}