package com.company.template.api;

import com.company.template.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Minimal JWT issuance endpoint for template purposes.
 * In production, replace with real authentication (validate credentials, etc).
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtUtil jwtUtil;

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    public record LoginRequest(String username, String password) {}

    @PostMapping("/token")
    public ResponseEntity<Map<String, String>> issueToken(@RequestBody LoginRequest req) {
        // Template skeleton: accept any username, ignore password; issue short-lived token
        // Replace with proper authentication against database and password verification.
        String token = jwtUtil.generateToken(req.username(), 3600);
        return ResponseEntity.ok(Map.of("token", token));
    }
}