# Finance Tracker

This is a full-stack finance tracking application where users can register, login, and manage their income and expenses.

## Features

- User registration and login
- JWT authentication
- Add transactions (income/expense)
- View all transactions
- Protected routes using middleware

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT Authentication
- HTML, CSS, JavaScript

## Project Structure

- models → User and Transaction schemas  
- routes → Auth and Transaction routes  
- middleware → Authentication middleware  
- public → Frontend (index.html)  
- server.js → Main backend file  

## Setup

1. Install dependencies:
npm install

2. Create a .env file and add:
MONGODB_URL=YOUR URL
PORT=5000

3. Run the server
npx nodemon server.js

4. Open the browser
http://localhost:5000


## API Endpoints

Auth:
- POST /api/auth/register  
- POST /api/auth/login  

Transactions:
- POST /api/dashboard/add  
- GET /api/transactions  

## Author

Aayushi Rai