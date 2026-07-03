# 🏋️ FitTrack AI

A Microservices-Based Fitness Tracking Platform built using Spring Boot, React, MongoDB, RabbitMQ, and AI-powered recommendations. The platform enables users to track workouts, monitor fitness activities, manage profiles securely, and receive personalized fitness insights through an intelligent recommendation engine.

---

## 📌 Project Overview

FitTrack AI is a scalable full-stack fitness management application designed using a microservices architecture. The platform allows users to record workouts, monitor progress, and receive AI-driven fitness recommendations.

The application follows modern cloud-native development practices with service discovery, centralized configuration, API Gateway routing, asynchronous messaging, and secure JWT-based authentication.

---

## 🚀 Key Features

### 👤 User Management
- User Registration and Login
- JWT-Based Authentication
- Password Encryption using BCrypt
- User Profile Management
- Role-Based Access Control

### 🏃 Activity Tracking
- Log Workout Activities
- Track Duration and Calories Burned
- Activity History Management
- Activity Categorization

### 🤖 AI Recommendation Engine
- Personalized Fitness Suggestions
- Workout Pattern Analysis
- Recommendation Generation Based on User Activities
- Extensible AI Service Architecture

### 🔗 Microservices Architecture
- Independent Service Deployment
- Service Discovery using Eureka
- API Gateway Routing
- Centralized Configuration Management
- Asynchronous Communication using RabbitMQ

---

## 🏗️ System Architecture

```text
                        +----------------+
                        | React Frontend |
                        +--------+-------+
                                 |
                                 v
                        +----------------+
                        |  API Gateway   |
                        +--------+-------+
                                 |
        ------------------------------------------------
        |                    |                         |
        v                    v                         v

+---------------+   +---------------+      +----------------+
| User Service  |   | Activity      |      |   AI Service   |
|               |   | Service       |      |                |
+-------+-------+   +-------+-------+      +--------+-------+
        |                   |                       |
        |                   |                       |
        v                   v                       v

+---------------+   +---------------+      +----------------+
| PostgreSQL /  |   | MongoDB       |      | Recommendation |
| User Database |   | Activities DB |      | Engine         |
+---------------+   +---------------+      +----------------+

               ↕
        +--------------+
        | RabbitMQ     |
        +--------------+

               ↕
        +--------------+
        | Eureka Server|
        +--------------+

               ↕
        +--------------+
        | Config Server|
        +--------------+
```

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring Cloud
- Spring Security
- Spring Data JPA
- Spring Data MongoDB
- JWT Authentication
- RabbitMQ
- Maven

### Frontend
- React
- Vite
- Material UI (MUI)
- Axios
- React Router

### Database
- MongoDB
- PostgreSQL

### DevOps & Tools
- Docker
- Git
- GitHub
- Postman

---

## 📂 Microservices

### User Service
Handles:
- User Registration
- Authentication
- Authorization
- Profile Management
- JWT Token Generation & Validation

### Activity Service
Handles:
- Workout Tracking
- Activity Records
- Calories Monitoring
- User Activity History

### AI Service
Handles:
- Fitness Recommendations
- Activity Analysis
- Personalized Suggestions

### API Gateway
Handles:
- Request Routing
- Authentication Filtering
- Cross-Origin Resource Sharing (CORS)
- Service Communication

### Eureka Server
Handles:
- Service Discovery
- Dynamic Service Registration

### Config Server
Handles:
- Centralized Configuration Management

---

## 🔐 Security Features

- JWT Authentication
- BCrypt Password Encryption
- Secure API Access
- Gateway-Level Authentication Filters
- Role-Based Authorization

---

## ⚡ Event-Driven Communication

RabbitMQ is used for asynchronous communication between microservices.

Benefits:
- Loose Coupling
- Better Scalability
- Improved Reliability
- Event-Driven Processing

---

## 📁 Project Structure

```text
FitTrack_AI/
│
├── configserver/
├── eureka/
├── gateway/
├── userservice/
├── activityservice/
├── aiservice/
├── fitness-app-frontend/
│
├── pom.xml
└── README.md
```

---

## ▶️ Getting Started

### Clone Repository

```bash
git clone https://github.com/your-username/FitTrack_AI.git
cd FitTrack_AI
```

### Start Infrastructure

1. Start MongoDB
2. Start PostgreSQL
3. Start RabbitMQ

### Start Backend Services

Run services in the following order:

```text
1. Config Server
2. Eureka Server
3. API Gateway
4. User Service
5. Activity Service
6. AI Service
```

### Start Frontend

```bash
cd fitness-app-frontend
npm install
npm run dev
```

---

## 📊 Core Functionalities

- Secure User Authentication
- Fitness Activity Tracking
- Workout Monitoring
- Calorie Tracking
- Activity Analytics
- AI-Powered Recommendations
- Distributed Service Architecture

---

## 🎯 Future Enhancements

- AI-Based Diet Recommendations
- Goal Tracking System
- Wearable Device Integration
- Fitness Dashboard Analytics
- Real-Time Notifications
- Cloud Deployment on AWS
- Kubernetes Orchestration
- Mobile Application Development

---

## 📈 Learning Outcomes

This project demonstrates:

- Microservices Architecture
- Distributed Systems Design
- API Gateway Implementation
- Service Discovery
- Event-Driven Architecture
- JWT Authentication
- Spring Cloud Ecosystem
- Full-Stack Development
- Scalable Application Design

---
