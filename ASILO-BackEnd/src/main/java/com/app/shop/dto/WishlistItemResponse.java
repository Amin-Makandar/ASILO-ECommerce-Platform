package com.app.shop.dto;

public class WishlistItemResponse {
	
	private Long productId;
    private String name;
    private String imageUrl;
    private Double price;
    private String category;

    public WishlistItemResponse(Long productId, String name, String imageUrl, Double price, String category) {
        this.productId = productId;
        this.name = name;
        this.imageUrl = imageUrl;
        this.price = price;
        this.category = category;
    }

	public Long getProductId() {
		return productId;
	}

	public String getName() {
		return name;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public Double getPrice() {
		return price;
	}

	public String getCategory() {
		return category;
	}
    
    
}
