package com.app.shop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.shop.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
