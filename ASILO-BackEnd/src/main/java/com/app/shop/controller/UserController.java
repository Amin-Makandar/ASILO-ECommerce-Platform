package com.app.shop.controller;

import org.springframework.web.bind.annotation.*;

import com.app.shop.dto.ApiResponse;
import com.app.shop.dto.LoginRequest;
import com.app.shop.dto.UserRequest;
import com.app.shop.entity.User;
import com.app.shop.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ApiResponse<User> createUser(@Valid @RequestBody UserRequest request) {

        User user = userService.createUser(request);

        return new ApiResponse<>(
                "success",
                "User created successfully",
                user
        );
    }
    
    // ✅ Login API (NEW)
    @PostMapping("/login")
    public ApiResponse<String> login(@RequestBody LoginRequest request) {

        String token = userService.login(request);

        return new ApiResponse<>(
                "success",
                "login successfully",
                token
        );
    }
}