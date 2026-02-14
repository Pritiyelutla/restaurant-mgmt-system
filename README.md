# Restaurant Order Management System

## Project Overview

This is a full-stack Restaurant Order Management System built using React and NestJS.  
The application supports role-based access control where different users (Admin, Manager, Member) can perform different actions.

The system allows users to create restaurants, create orders, checkout orders, manage payments, and update payment methods based on their role.

---

## Tech Stack

- Frontend: React + TypeScript
- Backend: NestJS
- Database: MySQL
- Authentication: JWT (Role-based access control)

---

## Features

- Role-based authentication (ADMIN, MANAGER, MEMBER)
- Create Restaurants (Admin only)
- View Restaurants & Menu Items
- Create Orders
- Checkout Orders
- Payment Page with total amount display
- Update Payment Method (Admin only)
- Cancel Orders (Admin and Manager)
- Pay for Orders (Admin and Manager)
- Disabled actions for unauthorized roles
- Protected routes using role guards

## System Architecture

Frontend (React)  
        ↓  
Backend (NestJS REST API)  
        ↓  
MySQL Database  

Role-based access is implemented using JWT authentication and NestJS Guards.

---

## Prerequisites

Make sure the following are installed:

- Node.js (v18 or above recommended)
- npm
- MySQL

---

## Database Setup

1. Open MySQL.
2. Create a database:

```sql
CREATE DATABASE restaurant_db;


# How to Run the Application Locally

Follow the steps below to run the project on your local machine.

---

## Clone the Repository


git clone <your-github-repository-link>
cd <project-folder-name>

# run backend
cd backend
npm install
npm run start:dev
http://localhost:3000

# run frontend
cd frontend
npm install
npm start
http://localhost:3001



CREATE DATABASE restaurant_db;


# default Users
ADMIN

Email: priti@gmail.com
Password: Priti@123

MANAGER

Email: manager1@gmail.com
Password: Manager@123

MEMBER

Email: member1@gmail.com
Password: Member@123