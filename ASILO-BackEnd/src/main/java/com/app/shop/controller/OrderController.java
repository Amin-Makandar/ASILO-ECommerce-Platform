package com.app.shop.controller;

import org.springframework.web.bind.annotation.*;

import com.app.shop.dto.OrderResponse;
import com.app.shop.service.OrderService;

import java.util.List;

import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // 🔥 PLACE ORDER
    @PostMapping
    public Long placeOrder(Authentication authentication) {

        String email = authentication.getName();

        return orderService.placeOrder(email);
    }
    
    @GetMapping
    public List<OrderResponse> getOrders(Authentication authentication) {

        String email = authentication.getName();

        return orderService.getOrders(email);
    }
    
    @GetMapping("/{id}")
    public OrderResponse getOrderById(@PathVariable Long id,
                                     Authentication authentication) {

        String email = authentication.getName();

        return orderService.getOrderById(email, id);
    }
    
    @PutMapping("/{id}/status")
    public String updateStatus(@PathVariable Long id,
                               @RequestParam String value) {

        return orderService.updateOrderStatus(id, value);
    }
    
    @GetMapping("/admin")
    public List<OrderResponse> getAllOrdersForAdmin() {
        return orderService.getAllOrders();
    }
    
    // user cancel order
    @PutMapping("/{id}/cancel")
    public String cancelOrder(@PathVariable Long id, Authentication authentication) {

        String email = authentication.getName();

        return orderService.cancelOrder(id, email);
    }
    
    //admin cancel order
    @PutMapping("/admin/{id}/cancel")
    public String adminCancelOrder(@PathVariable Long id) {
        return orderService.adminCancelOrder(id);
    }
    
    //
    @PutMapping("/{id}/pay") 
    public String markAsPaid(@PathVariable Long id) { 
    	return orderService.markOrderPaid(id); 
    }
}	