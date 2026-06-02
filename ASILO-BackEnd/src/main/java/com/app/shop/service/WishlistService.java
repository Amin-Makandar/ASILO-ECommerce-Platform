package com.app.shop.service;

import com.app.shop.dto.WishlistItemResponse;
import com.app.shop.entity.Product;
import com.app.shop.entity.User;
import com.app.shop.entity.Wishlist;
import com.app.shop.entity.WishlistItem;
import com.app.shop.repository.ProductRepository;
import com.app.shop.repository.UserRepository;
import com.app.shop.repository.WishlistRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {

    private static final Logger log =
            LoggerFactory.getLogger(WishlistService.class);

    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public WishlistService(WishlistRepository wishlistRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    private Long getUserIdFromEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> {
                    log.error("User not found for email={}", email);
                    return new RuntimeException("User not found");
                });

        return user.getId();
    }

    private Wishlist getOrCreateWishlist(String email) {
        Long userId = getUserIdFromEmail(email);

        log.info("Fetching wishlist for userId={}, email={}", userId, email);

        return wishlistRepository.findByUserId(userId)
                .orElseGet(() -> {
                    log.info("Wishlist not found. Creating new wishlist for userId={}", userId);

                    Wishlist wishlist = new Wishlist();
                    wishlist.setUserId(userId);

                    return wishlistRepository.save(wishlist);
                });
    }

    public void addToWishlist(String email, Long productId) {

        log.info("Adding to wishlist: email={}, productId={}", email, productId);

        Wishlist wishlist = getOrCreateWishlist(email);

        boolean exists = wishlist.getItems().stream()
                .anyMatch(item -> item.getProduct().getId().equals(productId));

        if (exists) {
            log.warn("Product already exists in wishlist: productId={}", productId);
            throw new RuntimeException("Product already in wishlist");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> {
                    log.error("Product not found: productId={}", productId);
                    return new RuntimeException("Product not found");
                });

        WishlistItem item = new WishlistItem();
        item.setWishlist(wishlist);
        item.setProduct(product);

        wishlist.getItems().add(item);

        wishlistRepository.save(wishlist);

        log.info("Product added to wishlist successfully");
    }

    public void removeFromWishlist(String email, Long productId) {

        log.info("Removing from wishlist: email={}, productId={}", email, productId);

        Wishlist wishlist = getOrCreateWishlist(email);

        boolean removed = wishlist.getItems().removeIf(item ->
                item.getProduct().getId().equals(productId)
        );

        if (!removed) {
            log.warn("Product not found in wishlist: productId={}", productId);
        }

        wishlistRepository.save(wishlist);

        log.info("Product removed from wishlist");
    }

    private WishlistItemResponse mapToDTO(WishlistItem item) {

        Product p = item.getProduct();

        return new WishlistItemResponse(
                p.getId(),
                p.getName(),
                p.getImageUrl(),
                p.getPrice(),
                p.getCategory().getName()
        );
    }

    public List<WishlistItemResponse> getWishlist(String email) {

        log.info("Fetching wishlist items for email={}", email);

        Wishlist wishlist = getOrCreateWishlist(email);

        List<WishlistItemResponse> response =
                wishlist.getItems()
                        .stream()
                        .map(this::mapToDTO)
                        .toList();

        log.info("Wishlist fetched successfully. Total items={}", response.size());

        return response;
    }

    public int getWishlistCount(String email) {
        Wishlist wishlist = getOrCreateWishlist(email);
        return wishlist.getItems().size();
    }
}
