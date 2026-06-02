package com.app.shop.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    // 🔐 Secret key (must be long enough for HS256)
    private final String SECRET = "mysecretkeymysecretkeymysecretkey12345";

    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    // ✅ GENERATE TOKEN (EMAIL + ROLE)
    public String generateToken(String email, String role) {

        System.out.println("Generating token for: " + email + " with role: " + role);

        return Jwts.builder()
                .setSubject(email)
                .claim("role", role) // 🔥 VERY IMPORTANT
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60)) // 1 hour
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    // ✅ EXTRACT EMAIL
    public String extractEmail(String token) {
        return getClaims(token).getSubject();
    }

    // ✅ EXTRACT ROLE (SAFE VERSION)
    public String extractRole(String token) {
        String role = getClaims(token).get("role", String.class);

        if (role == null) {
            System.out.println("⚠️ Role not found in token!");
        }

        return role;
    }

    // ✅ VALIDATE TOKEN (IMPROVED DEBUG)
    public boolean validateToken(String token) {
        try {
            getClaims(token);
            return true;

        } catch (ExpiredJwtException e) {
            System.out.println("❌ Token expired");

        } catch (MalformedJwtException e) {
            System.out.println("❌ Invalid token format");

        } catch (@SuppressWarnings("deprecation") SignatureException e) {
            System.out.println("❌ Invalid signature");

        } catch (IllegalArgumentException e) {
            System.out.println("❌ Token is empty or null");

        } catch (Exception e) {
            System.out.println("❌ Token validation error: " + e.getMessage());
        }

        return false;
    }

    // 🔧 COMMON METHOD (centralized parsing)
    private Claims getClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}