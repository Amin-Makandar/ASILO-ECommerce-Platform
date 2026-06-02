package com.app.shop.dto;

public class CartItemResponse {

    private Long id; // ✅ changed
    private Long productId;
    private String productName; // ✅ changed
    private String imageUrl;
    private double price;
    private int quantity;
    private int availableQuantity;

    public CartItemResponse(Long id,
                            Long productId,
                            String productName,
                            String imageUrl,
                            double price,
                            int quantity,
                            int availableQuantity) {
        this.id = id;
        this.productId = productId;
        this.productName = productName;
        this.imageUrl = imageUrl;
        this.price = price;
        this.quantity = quantity;
        this.availableQuantity = availableQuantity;
    }

    public Long getId() {
        return id;
    }

    public Long getProductId() {
        return productId;
    }

    public String getProductName() {
        return productName;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public double getPrice() {
        return price;
    }

    public int getQuantity() {
        return quantity;
    }

    public int getAvailableQuantity() {
        return availableQuantity;
    }
}