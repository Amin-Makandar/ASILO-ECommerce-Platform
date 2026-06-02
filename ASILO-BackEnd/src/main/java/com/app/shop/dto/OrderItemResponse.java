package com.app.shop.dto;

public class OrderItemResponse {

    private Long productId;      // 🔥 ADD
    private String productName;
    private String category;     // 🔥 ADD
    private int quantity;
    private double price;
    private String imageUrl;

    public OrderItemResponse(Long productId,
                             String productName,
                             String category,
                             int quantity,
                             double price,
                             String imageUrl) {
        this.productId = productId;
        this.productName = productName;
        this.category = category;
        this.quantity = quantity;
        this.price = price;
        this.imageUrl = imageUrl; 
    }

    public Long getProductId() {
        return productId;
    }

    public String getProductName() {
        return productName;
    }

    public String getCategory() {
        return category;
    }

    public int getQuantity() {
        return quantity;
    }

    public double getPrice() {
        return price;
    }
    
    public String getImageUrl() {
        return imageUrl;
    }
}