package com.app.shop.dto;

import java.time.LocalDateTime;
import java.util.List;

public class OrderResponse {

    private Long orderId;
    private double total;
    private String status;
    private LocalDateTime createdAt;
    private String userName;
    private String userEmail;
    private String paymentStatus;

    private List<OrderItemResponse> items;

    public OrderResponse(Long orderId,
                         double total,
                         String status,
                         LocalDateTime createdAt,
                         List<OrderItemResponse> items,
                         String userName,
                         String userEmail,
                         String paymentStatus) {
        this.orderId = orderId;
        this.total = total;
        this.status = status;
        this.createdAt = createdAt;
        this.items = items;
        this.userName = userName;
        this.userEmail = userEmail;
        this.paymentStatus = paymentStatus;
    
    }

    public Long getOrderId() {
        return orderId;
    }

    public double getTotal() {
        return total;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<OrderItemResponse> getItems() {
        return items;
    }
    public String getUserName() {
        return userName;
    }

    public String getUserEmail() {
        return userEmail;
    }
    
    public String getPaymentStatus() {
        return paymentStatus;
    }
}