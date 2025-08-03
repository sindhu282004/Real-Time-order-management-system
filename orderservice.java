package com.example.orderservice.service;

import com.example.orderservice.model.Order;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface OrderService {
    Order createOrder(String customerName, Double orderAmount, MultipartFile invoiceFile);
    Order getOrder(UUID orderId);
    List<Order> getAllOrders();
}
