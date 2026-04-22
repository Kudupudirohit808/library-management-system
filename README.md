# Library Management System

A Spring Boot backend application for managing a library system, including books, authors, categories, users, and profiles with RESTful APIs.  
Built as a practice project to understand backend development, database integration, and API design.

---

## Features

- Book management (add, update, delete, view)
- Author management
- Category management
- User management
- Profile management
- RESTful API architecture
- PostgreSQL database integration

---

## Tech Stack

- Java
- Spring Boot
- PostgreSQL
- Maven
- Spring Data JPA
- Hibernate

---

## API Endpoints

The system exposes RESTful APIs for managing Books, Authors, Categories, Users, and Profiles.

### Book APIs
- GET    /books           → Get all books  
- GET    /books/{id}      → Get book by ID  
- POST   /books           → Add a new book  
- PUT    /books/{id}      → Update book  
- DELETE /books/{id}      → Delete book  

### Author APIs
- GET    /authors         → Get all authors  
- GET    /authors/{id}    → Get author by ID  
- POST   /authors         → Add a new author  
- PUT    /authors/{id}    → Update author  
- DELETE /authors/{id}    → Delete author  

### Category APIs
- GET    /categories      → Get all categories  
- GET    /categories/{id} → Get category by ID  
- POST   /categories      → Add a new category  
- PUT    /categories/{id} → Update category  
- DELETE /categories/{id} → Delete category  

### User APIs
- GET    /users           → Get all users  
- GET    /users/{id}      → Get user by ID  
- POST   /users           → Register new user  
- PUT    /users/{id}      → Update user  
- DELETE /users/{id}      → Delete user  

### Profile APIs
- GET    /profiles        → Get all profiles  
- GET    /profiles/{id}   → Get profile by ID  
- POST   /profiles        → Create profile  
- PUT    /profiles/{id}   → Update profile  
- DELETE /profiles/{id}   → Delete profile

---

## Database Configuration

Update `application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/library_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
