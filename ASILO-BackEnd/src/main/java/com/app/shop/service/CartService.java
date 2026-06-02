package com.app.shop.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.app.shop.dto.CartRequest;
import com.app.shop.dto.CartItemResponse;
import com.app.shop.dto.CartResponse;
import com.app.shop.entity.*;
import com.app.shop.repository.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    public CartService(CartRepository cartRepository,
                       CartItemRepository cartItemRepository,
                       ProductRepository productRepository,
                       UserRepository userRepository,
                       OrderRepository orderRepository) {
    	
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    /* ================= ADD TO CART ================= */
    
    public String addToCart(String email, CartRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    return cartRepository.save(newCart);
                });

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // ✅ USE REPOSITORY (NOT STREAM)
        Optional<CartItem> existingItem =
                cartItemRepository.findByCartAndProduct(cart, product);

        if (existingItem.isPresent()) {

            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + request.getQuantity());

            cartItemRepository.save(item);

        } else {

            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(request.getQuantity());

            cartItemRepository.save(item);
        }

        return "Product added to cart";
    }

    /* ================= VIEW CART ================= */
    public CartResponse getCart(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItemResponse> items = cart.getItems()
                .stream()
                .map(item -> {
                    Product product = item.getProduct();

                    // ✅ IMPORTANT: RETURN THIS
                    return new CartItemResponse(
                            item.getId(),
                            product.getId(),
                            product.getName(),
                            product.getImageUrl(),
                            product.getPrice(),
                            item.getQuantity(),
                            product.getQuantity()
                    );
                })
                .collect(Collectors.toList());

        double total = items.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity())
                .sum();

        return new CartResponse(items, total);
    }

    /* ================= REMOVE ITEM ================= */
    public String removeFromCart(String email, Long itemId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        // 🔐 Security check
        if (!item.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        cartItemRepository.delete(item);

        return "Item removed from cart";
    }

    /* ================= UPDATE QUANTITY ================= */
    public String updateQuantity(String email, Long itemId, int quantity) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        // 🔐 Security check
        if (!item.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        if (quantity <= 0) {
            cartItemRepository.delete(item);
            return "Item removed (quantity was zero)";
        }

        // 🔥 Optional: Prevent exceeding stock
        if (quantity > item.getProduct().getQuantity()) {
            throw new RuntimeException("Requested quantity exceeds available stock");
        }

        item.setQuantity(quantity);
        cartItemRepository.save(item);

        return "Quantity updated";
    }
    
    /* ================= BUY AGAIN ================= */
    @Transactional
    public String reorder(Long orderId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        for (OrderItem item : order.getItems()) {

            Product product = productRepository.findById(
                    item.getProduct().getId()
            ).orElseThrow(() -> new RuntimeException("Product not found"));

            Optional<CartItem> existingItem =
                    cartItemRepository.findByCartAndProduct(cart, product);

            if (existingItem.isPresent()) {

                CartItem existing = existingItem.get();
                existing.setQuantity(
                        existing.getQuantity() + item.getQuantity()
                );

                cartItemRepository.save(existing); // ✅ important

            } else {

                CartItem newItem = new CartItem();
                newItem.setCart(cart);
                newItem.setProduct(product);
                newItem.setQuantity(item.getQuantity());

                cartItemRepository.save(newItem);
            }
        }

        return "Items added to cart";
    }
}