package com.app.shop.dto;

import org.springframework.web.multipart.MultipartFile;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ProductRequest {

    @NotBlank(message = "Name is Required")
    private String name;

    @NotBlank(message = "Describe Product")
    private String description;

    @NotNull(message = "Price is Required")
    private Double price;

    @NotNull(message = "Quantity is Required")
    private Integer quantity;

    @NotNull(message = "Category is Required")
    private Long categoryId;
    
    private String imageUrl; // ✅ ADD THIS
    private MultipartFile image; // 🔥 NEW

    // getters & setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getImageUrl() {
		return imageUrl;
	}
	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

    public MultipartFile getImage() { return image; }
    
    public void setImage(MultipartFile image) {
        this.image = image;
    }
   
}