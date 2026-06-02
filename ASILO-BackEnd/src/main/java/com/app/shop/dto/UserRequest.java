package com.app.shop.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserRequest {
	
	@NotBlank(message = "Name is required")
    private String name;
	
	@Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    private String email;
	
	@NotBlank(message = "Password is required")
	@Size(min = 4,message="Minimum 4 Characters Required")
    private String password;

    public UserRequest() {}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}