package com.app.shop.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.shop.dto.ApiResponse;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public ApiResponse<String> hello() {
        return new ApiResponse<>("success", "Public API", "Hello World");
    }

    @GetMapping("/secure")
    public ApiResponse<String> secure() {
        return new ApiResponse<>("success", "Secure API", "Protected data");
    }

    @GetMapping("/user/dashboard")
    public ApiResponse<String> userApi() {
        return new ApiResponse<>("success", "User API", "User access granted");
    }

    @GetMapping("/admin/dashboard")
    public ApiResponse<String> adminApi() {
        return new ApiResponse<>("success", "Admin API", "Admin access granted");
    }
}