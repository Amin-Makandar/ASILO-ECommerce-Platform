package com.app.shop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.shop.entity.WishlistItem;

public interface WishlistItemRepository extends JpaRepository<WishlistItem ,Long> {

}
