package dev.sourav.portfolio_backend.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
    
    private static final Logger log = LoggerFactory.getLogger(ContactController.class);

    @PostMapping
    public ResponseEntity<String> submitContactForm(@Valid @RequestBody ContactRequest request) {
        // In a real application, you would save this to a DB or send an email.
        log.info("Received contact form submission from: {}", request.getEmail());
        log.info("Message: {}", request.getMessage());
        
        return ResponseEntity.ok("Message received successfully!");
    }

    public static class ContactRequest {
        @NotBlank(message = "Name is required")
        private String name;

        @Email(message = "Valid email is required")
        @NotBlank(message = "Email is required")
        private String email;

        @NotBlank(message = "Message is required")
        private String message;

        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}
