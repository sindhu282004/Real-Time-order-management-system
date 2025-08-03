package com.example.orderservice.model;

import lombok.*;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbBean;
import software.amazon.awssdk.enhanced.dynamodb.mapper.annotations.DynamoDbPartitionKey;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@DynamoDbBean
public class Order {
    private UUID orderId;
    private String customerName;
    private Double orderAmount;
    private String orderDate;
    private String invoiceFileUrl;

    @DynamoDbPartitionKey
    public UUID getOrderId() { return orderId; }
}
