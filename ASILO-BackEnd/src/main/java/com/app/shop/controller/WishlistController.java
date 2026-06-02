package com.app.shop.controller;

import com.app.shop.dto.ApiResponse;
import com.app.shop.dto.WishlistItemResponse;
import com.app.shop.service.WishlistService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/wishlist")
public class WishlistController {

    private static final Logger log =
            LoggerFactory.getLogger(WishlistController.class);

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // JWT principal name is email, not userId
    private String getUserEmail(Authentication auth) {
        return auth.getName();
    }

    @PostMapping("/{productId}")
    public ApiResponse<String> addToWishlist(@PathVariable Long productId,
                                             Authentication auth) {

        String email = getUserEmail(auth);

        log.info("API HIT: Add to Wishlist - email={}, productId={}",
                email, productId);

        wishlistService.addToWishlist(email, productId);

        log.info("API SUCCESS: Product added to wishlist");

        return new ApiResponse<>(
                "success",
                "Product added to wishlist",
                null
        );
    }

    @DeleteMapping("/{productId}")
    public ApiResponse<String> removeFromWishlist(@PathVariable Long productId,
                                                  Authentication auth) {

        String email = getUserEmail(auth);

        log.info("API HIT: Remove from Wishlist - email={}, productId={}",
                email, productId);

        wishlistService.removeFromWishlist(email, productId);

        log.info("API SUCCESS: Product removed from wishlist");

        return new ApiResponse<>(
                "success",
                "Product removed from wishlist",
                null
        );
    }

    @GetMapping
    public ApiResponse<List<WishlistItemResponse>> getWishlist(Authentication auth) {

        String email = getUserEmail(auth);

        log.info("API HIT: Get Wishlist - email={}", email);

        List<WishlistItemResponse> wishlist =
                wishlistService.getWishlist(email);

        log.info("API SUCCESS: Wishlist fetched");

        return new ApiResponse<>(
                "success",
                "Wishlist fetched successfully",
                wishlist
        );
    }

    @GetMapping("/count")
    public ApiResponse<Integer> getWishlistCount(Authentication auth) {

        String email = getUserEmail(auth);

        int count = wishlistService.getWishlistCount(email);

        return new ApiResponse<>(
                "success",
                "Wishlist count fetched",
                count
        );
    }
}
