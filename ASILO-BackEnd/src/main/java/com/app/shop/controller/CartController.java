package com.app.shop.controller;

import org.springframework.web.bind.annotation.*;

import com.app.shop.dto.CartRequest;
import com.app.shop.dto.CartResponse;
import com.app.shop.service.CartService;

import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // ✅ ADD TO CART
    @PostMapping
    public String addToCart(@RequestBody CartRequest request,
                           Authentication authentication) {

        String email = authentication.getName();

        return cartService.addToCart(email, request);
    }
    
    @GetMapping
    public CartResponse getCart(Authentication authentication) {

        String email = authentication.getName();

        return cartService.getCart(email);
    }
    
    @DeleteMapping("/{itemId}")
    public String removeFromCart(@PathVariable Long itemId, Authentication authentication) {
    	String email = authentication.getName();
    	return cartService.removeFromCart(email, itemId);
    }
    
    @PutMapping("/{itemId}")
    public String updateQuantity(@PathVariable Long itemId,
                                @RequestParam int quantity,
                                Authentication authentication) {

        String email = authentication.getName();

        return cartService.updateQuantity(email, itemId, quantity);
    }
    
    @PostMapping("/reorder/{orderId}")
    public String reorder(@PathVariable Long orderId, Authentication auth) {
        String email = auth.getName();
        return cartService.reorder(orderId, email);
    }
}