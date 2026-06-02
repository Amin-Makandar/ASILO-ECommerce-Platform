package com.app.shop.dto;

public class ProductResponse {

    private Long id;
    private String name;
    private double price;
    private String category;
    private String description;
    private String imageUrl;
    private int quantity; // ✅ STOCK

    // ✅ UPDATED CONSTRUCTOR
    public ProductResponse(
            Long id,
            String name,
            double price,
            String category,
            String description,
            String imageUrl,
            int quantity   // 🔥 ADD
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.description = description;
        this.imageUrl = imageUrl;
        this.quantity = quantity; // 🔥 ADD
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public double getPrice() { return price; }
    public String getCategory() { return category; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public int getQuantity() { return quantity; } // ✅ IMPORTANT
}