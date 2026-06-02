package com.app.shop.service;

import org.springframework.stereotype.Service;

import com.app.shop.dto.OrderItemResponse;
import com.app.shop.dto.OrderResponse;
import com.app.shop.entity.*;
import com.app.shop.repository.*;

import jakarta.transaction.Transactional;

import java.util.List;
import java.util.stream.Collectors; // ✅ ADDED

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository,
                        CartRepository cartRepository,
                        CartItemRepository cartItemRepository,
                        UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public Long placeOrder(String email) {

        // 1️⃣ Get user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2️⃣ Get cart
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        // 3️⃣ Get cart items
        List<CartItem> cartItems = cart.getItems();

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // 4️⃣ Create order
        Order order = new Order();
        order.setUser(user);
        order.setStatus("PENDING");

        // 5️⃣ Convert cart items → order items
        List<OrderItem> orderItems = cartItems.stream().map(cartItem -> {

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(cartItem.getProduct());
            item.setQuantity(cartItem.getQuantity());
            item.setPrice(cartItem.getProduct().getPrice());

            return item;

        }).collect(Collectors.toList());

        // 🔥 Ensure mapping
        for (OrderItem item : orderItems) {
            item.setOrder(order);
        }

        order.setItems(orderItems);

        // 6️⃣ Calculate total
        double total = orderItems.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity())
                .sum();

        order.setTotalAmount(total);

        // 7️⃣ Save order
        Order savedOrder = orderRepository.save(order);
        orderRepository.flush(); // ensures ID is generated

        // 8️⃣ Clear cart
        cartItemRepository.deleteByCart(cart);
        cart.setItems(new java.util.ArrayList<>());

        // ✅ IMPORTANT: RETURN ORDER ID
        return savedOrder.getId();
    }
    
    
    public List<OrderResponse> getOrders(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepository.findByUser(user);

        return orders.stream().map(order -> {

            List<OrderItemResponse> items = order.getItems()
                    .stream()
                    .map(item -> new OrderItemResponse(
                            item.getProduct().getId(),
                            item.getProduct().getName(),
                            item.getProduct().getCategory().getName(),
                            item.getQuantity(),
                            item.getPrice(),
                            item.getProduct().getImageUrl()
                    ))
                    .collect(Collectors.toList()); // ✅ consistency fix

            return new OrderResponse(
                    order.getId(),
                    order.getTotalAmount(),
                    order.getStatus(),
                    order.getCreatedAt(),
                    items,
                    order.getUser().getName(),     
                    order.getUser().getEmail(),
                    order.getPaymentStatus() 
            );

        }).collect(Collectors.toList()); // ✅ consistency fix
    }
    
    
    public OrderResponse getOrderById(String email, Long orderId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        List<OrderItemResponse> items = order.getItems()
                .stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getProduct().getCategory().getName(),
                        item.getQuantity(),
                        item.getPrice(),
                        item.getProduct().getImageUrl()
                ))
                .collect(Collectors.toList()); // ✅ consistency fix

        return new OrderResponse(
                order.getId(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getCreatedAt(),
                items,
                order.getUser().getName(),     
                order.getUser().getEmail(),
                order.getPaymentStatus() 
        );
    }
    
 // ================= EXISTING METHODS =================

    @Transactional
    public String updateOrderStatus(Long orderId, String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // ✅ USE IT HERE
        if (!isValidTransition(order.getStatus(), status)) {
            throw new RuntimeException("Invalid status transition");
        }

        order.setStatus(status.toUpperCase());

        orderRepository.save(order);

        return "Order status updated to " + status;
    }

    // ================= ADD HERE =================
    private boolean isValidTransition(String current, String next) {

        return switch (current) {
            case "PENDING" -> next.equals("PACKED") || next.equals("CANCELLED");
            case "PACKED" -> next.equals("SHIPPED") || next.equals("CANCELLED");
            case "SHIPPED" -> next.equals("DELIVERED");
            default -> false;
        };
    }
    
    
    
    //get All Orders 
    public List<OrderResponse> getAllOrders() {

        List<Order> orders = orderRepository.findAll();

        return orders.stream().map(order -> {

            List<OrderItemResponse> items = order.getItems()
                    .stream()
                    .map(item -> new OrderItemResponse(
                            item.getProduct().getId(),
                            item.getProduct().getName(),
                            item.getProduct().getCategory().getName(),
                            item.getQuantity(),
                            item.getPrice(),
                            item.getProduct().getImageUrl()
                    ))
                    .toList();

            return new OrderResponse(
                    order.getId(),
                    order.getTotalAmount(),
                    order.getStatus(),
                    order.getCreatedAt(),
                    items,
                    order.getUser().getName(),     
                    order.getUser().getEmail(),
                    order.getPaymentStatus() 
            );

        }).toList();
    }
    
    //user cancel order
    @Transactional
    public String cancelOrder(Long orderId, String email) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // ✅ SECURITY CHECK
        if (!order.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        // ✅ BUSINESS RULE
        if (order.getStatus().equals("DELIVERED") || order.getStatus().equals("CANCELLED")) {
            throw new RuntimeException("Order cannot be cancelled");
        }

        order.setStatus("CANCELLED");

        orderRepository.save(order);

        return "Order cancelled successfully";
    }
    
    //admin cancel order
    @Transactional
    public String adminCancelOrder(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus().equals("DELIVERED")) {
            throw new RuntimeException("Delivered orders cannot be cancelled");
        }

        order.setStatus("CANCELLED");

        orderRepository.save(order);

        return "Order cancelled by admin";
    }
    
    //
    @Transactional
    public String markOrderPaid(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if ("PAID".equals(order.getPaymentStatus())) {
            throw new RuntimeException("Already paid");
        }

        order.setPaymentStatus("PAID");

        orderRepository.save(order); // 🔥 REQUIRED

        return "Payment successful";
    }	
    
}