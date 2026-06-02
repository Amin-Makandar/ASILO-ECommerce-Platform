package com.app.shop.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.app.shop.dto.CategoryResponse;
import com.app.shop.entity.Category;
import com.app.shop.repository.CategoryRepository;


@Service
public class CategoryService {
	
	private final CategoryRepository categoryRepository;
	
	public CategoryService(CategoryRepository categoryRepository) {
		this.categoryRepository = categoryRepository;
	}
	
	// ✅ Create category
	public Category createCategory(String name) {
		Category category = new Category();
		category.setName(name);
		return categoryRepository.save(category);
	}
	
	//getcategories name
	public List<CategoryResponse> getAllCategories(){
		return categoryRepository.findAll().stream().map(c -> new CategoryResponse(c.getId(),c.getName())) .toList();
	}
}
