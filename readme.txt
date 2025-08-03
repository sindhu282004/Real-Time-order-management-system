# Real-Time Order Management System

## Stack
React.js | Spring Boot | DynamoDB | S3 | SNS | Docker | GitHub Actions

## Setup

### AWS Setup
- DynamoDB: table `orders` (partition key: orderId)
- S3: bucket for invoices
- SNS: topic for notifications

### Running Locally

#### Backend
- `cd order-service`
- `mvn clean install`
- `java -jar target/order-service.jar`

#### Frontend
- `cd order-ui`
- `npm install`
- `npm start`

### API
- `POST /orders` – create order
- `GET /orders/{id}` – get order
- `GET /orders` – list all orders

### CI/CD
Setup in `.github/workflows/deploy.yml`.

### Swagger
API docs at `/swagger-ui.html` (backend running).

---

**This is a code scaffold. You’ll need to finish implementations for AWS integrations, error handling, security, and add best practices for production as required by your course guidelines.**

If you need a zipped sample starter repository with files, please clarify which section you'd like fleshed out (backend, frontend, CI/CD, or all).

---
