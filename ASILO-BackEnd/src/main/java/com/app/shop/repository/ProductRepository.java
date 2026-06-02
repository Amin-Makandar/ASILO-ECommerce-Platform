package com.app.shop.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import com.app.shop.entity.Product;


public interface ProductRepository extends JpaRepository<Product , Long>, JpaSpecificationExecutor<Product> {
	
	// 🔍 SEARCH BY NAME (case insensitive)
	Page<Product> findByNameContainingIgnoreCase(String name,Pageable pageable);
	
	// Search by Price Filter between Price min,max
	Page<Product> findByPriceBetween(double minPrice, double maxPrice, Pageable pageable);
	
	//Search product and filter Both 
	Page<Product> findByNameContainingIgnoreCaseAndPriceBetween(
			String name,
			double minPrice,
			double maxPrice,
			Pageable pageable
	);
	
	//search Product By ID
	Page<Product> findByCategoryId(Long categoryId, Pageable pageable);
	
	//search product with valid images
	Page<Product> findByImageUrlIsNotNullAndImageUrlNot(Pageable pageable, String empty);
}
