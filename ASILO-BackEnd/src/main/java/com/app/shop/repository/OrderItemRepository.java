package com.app.shop.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.shop.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long>{

}
