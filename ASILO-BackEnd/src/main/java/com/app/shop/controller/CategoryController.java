package com.app.shop.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.app.shop.dto.ApiResponse;
import com.app.shop.dto.CategoryResponse;
import com.app.shop.entity.Category;
import com.app.shop.service.CategoryService;

@RestController
@RequestMapping("/categories")
public class CategoryController {
	private final CategoryService categoryService;
	
	public CategoryController(CategoryService categoryService) {
		this.categoryService = categoryService;
	}
	
	//Create category
	@PostMapping
	public ApiResponse<Category> createCategory(@RequestParam String name){
		Category category = categoryService.createCategory(name);
		
		return new ApiResponse<>(
				"success",
				"Category Created Successfully",
				category
				);
	}
	
	@GetMapping
	public List<CategoryResponse> getAllCategories(){
		return categoryService.getAllCategories();
	}
	
}
