# Selora - Cosmetics E-Commerce Website

This is my final project for the Web Design and Programming course.

Selora is an online cosmetics store. It sells products from different local and global brands like Maybelline, Flormar, The Ordinary and Dior. There are 4 categories: Makeup, Skin Care, Hair Care and Perfume.

## Technologies I used

Frontend: React, Material UI, JavaScript, HTML, CSS
Backend: Java, Spring Boot
Database: PostgreSQL
Login and register: Firebase Authentication

## Folders

-frontend: React project
-backend: Spring Boot project
-database: database backup file (ecommdb_backup.dump)

## How to run the project

1.Database

Create a database called ecommdb and load the backup file:

    pg_restore -U postgres -p 5433 -d ecommdb ecommdb_backup.dump

Note:my PostgreSQL uses port 5433. If yours uses 5432 you should change the port in the command and in application.properties.

2.Backend

Write your postgres password in backend/src/main/resources/application.properties and run:

    cd backend
    mvnw spring-boot:run

Backend works on http://localhost:8080

3.Frontend

    cd frontend
    npm install
    npm run dev

Website opens on http://localhost:5173

## Admin

New users are saved as USER. To make a user admin I used this sql command:

    UPDATE users SET role = 'ADMIN' WHERE email = 'user@mail.com';

## Features

-Product list with search, category and brand filters
-Product detail page and suggested products
-Users can ask questions about products and admin can answer them
-Cart and buying products (stock decreases after buying)
-My orders page shows old orders with date and total price
-Admin panel: add product, change stock, answer questions