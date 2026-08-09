package com.example.backend.controller;

import com.example.backend.entity.QuizResult;
import com.example.backend.repository.QuizResultRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizResultController {

    private final QuizResultRepository quizResultRepository;

    public QuizResultController(
            QuizResultRepository quizResultRepository
    ) {
        this.quizResultRepository = quizResultRepository;
    }

    // Save quiz result
    @PostMapping
    public ResponseEntity<QuizResult> saveResult(
            @RequestBody QuizResult result,
            Authentication authentication
    ) {

        // Get the email of the currently authenticated user
        String loggedInEmail = authentication.getName();

        // Make sure the result belongs to the logged-in user
        result.setEmail(loggedInEmail);

        QuizResult savedResult =
                quizResultRepository.save(result);

        return ResponseEntity.ok(savedResult);
    }

    // Get only the logged-in user's quiz results
    @GetMapping
    public ResponseEntity<List<QuizResult>> getResults(
            Authentication authentication
    ) {

        String loggedInEmail = authentication.getName();

        List<QuizResult> results =
                quizResultRepository.findByEmailIgnoreCase(
                        loggedInEmail
                );

        return ResponseEntity.ok(results);
    }
}