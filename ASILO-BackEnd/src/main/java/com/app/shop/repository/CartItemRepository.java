package com.app.shop.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.shop.entity.Cart;
import com.app.shop.entity.CartItem;
import com.app.shop.entity.Product;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    void deleteByCart(Cart cart);

    // ✅ keep this (used for merge logic)
    Optional<CartItem> findByCartAndProduct(Cart cart, Product product);
}