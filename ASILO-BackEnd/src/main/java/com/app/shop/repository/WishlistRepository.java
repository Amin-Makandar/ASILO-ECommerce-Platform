package com.app.shop.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.app.shop.entity.Wishlist;

import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {

    Optional<Wishlist> findByUserId(Long userId);
}