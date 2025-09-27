package com.company.template.config;

import com.company.template.security.JwtUtil;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SecurityBeansConfig {

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(SecurityBeansConfig.class);

    @Bean
    public JwtUtil jwtUtil(@Value("${app.security.jwt.secret:change-me}") String secret) {
        if (secret != null && secret.getBytes(java.nio.charset.StandardCharsets.UTF_8).length >= 32) {
            return new JwtUtil(secret);
        } else {
            LOG.warn("JWT_SECRET is not secure (>=256 bits). Generating a secure HS256 key for runtime. Set app.security.jwt.secret to a strong value in production.");
            javax.crypto.SecretKey key = io.jsonwebtoken.security.Keys.secretKeyFor(io.jsonwebtoken.SignatureAlgorithm.HS256);
            return new JwtUtil(key);
        }
    }
}