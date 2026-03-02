# Virtual Debit Card System

A microservices-style virtual debit card platform with authentication, card management, and transaction logging.
Built with Node.js, Express, MongoDB, React, JWT, and Docker.

---

## Why This Project Was Built

To demonstrate a realistic end-to-end full-stack project covering:
- RESTful API design
- JWT-based authentication
- Role-based access control
- Modular backend architecture
- Docker-based deployment
- Unit and integration testing

---

## Tech Stack

- Backend: Node.js, Express.js
- Frontend: React.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Testing: Jest + Supertest
- DevOps: Docker + Docker Compose

---

## Architecture

The backend follows a modular monolith with microservices-style folder structure.
Each domain (auth, cards, transactions, admin) is isolated into its own module
with its own model, controller, and routes. Shared concerns like middleware,
config, and utils are separated.

Folder structure:

  virtual-debit-card-system/
    backend/
      src/
        app.js                  - Express app setup
        server.js               - Entry point
        config/db.js            - MongoDB connection
        modules/auth/           - Register, login, JWT
        modules/cards/          - Card creation, block/unblock
        modules/transactions/   - Transaction creation, history
        modules/admin/          - Admin-only routes
        middleware/             - auth, role, error handlers
        utils/generateCard.js   - Random card number/CVV/expiry
      tests/                    - Jest + Supertest tests
    frontend/
      src/
        App.jsx                 - Page routing
        api.js                  - All API calls
        pages/                  - Login, Register, Dashboard
        components/             - CardList, TransactionList, Forms
        styles.css
    docker-compose.yml
    README.md

---

## API Reference

Auth:
  POST  /api/auth/register   - Register a new user
  POST  /api/auth/login      - Login and receive JWT

Cards (requires JWT):
  POST  /api/cards               - Create a virtual card
  GET   /api/cards               - Get logged-in user cards
  PATCH /api/cards/:id/block     - Block a card
  PATCH /api/cards/:id/unblock   - Unblock a card

Transactions (requires JWT):
  POST  /api/transactions   - Create a transaction
  GET   /api/transactions   - Get logged-in user transactions

Admin (requires JWT + ADMIN role):
  GET   /api/admin/users   - List all users

---

## How JWT Auth Works

1. User registers - password is hashed with bcrypt (saltRounds=10)
2. User logs in - server verifies password, signs a JWT with userId and role
3. JWT returned to client, stored in localStorage
4. On every protected request, client sends: Authorization: Bearer TOKEN
5. auth.middleware.js verifies the token using JWT_SECRET
6. On success, req.user is populated with decoded payload

---

## How Role-Based Access Control Works

- Every user has a role: USER (default) or ADMIN
- The authorize(...roles) middleware checks req.user.role against allowed roles
- Example: router.get('/users', authenticate, authorize('ADMIN'), getAllUsers)
- If role does not match, returns 403 Access denied

---

## How Card Creation Works

1. Authenticated user calls POST /api/cards
2. Backend generates a random 16-digit card number, 3-digit CVV, expiry date
3. Card saved with userId reference and default status ACTIVE

Security Note: In production, card numbers must be encrypted/tokenized.
CVV must NEVER be stored after authorization. This is for demo only.

---

## How Transaction Processing Works

1. User sends POST /api/transactions with cardId, amount, merchant
2. Server validates card exists and belongs to the user
3. If card is BLOCKED, transaction logged as FAILED with reason
4. If card is ACTIVE, transaction logged as SUCCESS

---

## Environment Variables

Create a backend/.env file:

  PORT=5000
  MONGO_URI=mongodb://localhost:27017/virtualcards
  JWT_SECRET=your_super_secret_key_here

---

## Run Locally

  cd backend
  cp .env.example .env
  npm install
  npm run dev

  cd frontend
  npm install
  npm start

---

## Run with Docker

  docker-compose up --build

  Backend:  http://localhost:5000
  Frontend: http://localhost:3000
  MongoDB:  localhost:27017

---

## Run Tests

  cd backend
  npm test

Tests cover:
- User registration
- User login
- Card creation with JWT
- Transaction creation
- Blocked card rejection

---

## Sample API Requests

Register:
  POST /api/auth/register
  Body: { "name": "Alice", "email": "alice@example.com", "password": "pass123" }
  Response: { "message": "User registered", "userId": "..." }

Login:
  POST /api/auth/login
  Body: { "email": "alice@example.com", "password": "pass123" }
  Response: { "token": "eyJ...", "role": "USER", "name": "Alice" }

Create Card:
  POST /api/cards
  Header: Authorization: Bearer TOKEN
  Body: { "spendingLimit": 5000 }
  Response: { "cardNumber": "4...", "status": "ACTIVE", ... }

Create Transaction:
  POST /api/transactions
  Header: Authorization: Bearer TOKEN
  Body: { "cardId": "...", "amount": 200, "merchant": "Amazon" }
  Response: { "status": "SUCCESS", "merchant": "Amazon", ... }

---

## Interview Explanation

### How to explain this project in 1 minute

I built a Virtual Debit Card System where users can register, log in, create
virtual debit cards, and simulate transactions. The backend is Node.js with
Express using a modular structure - auth, cards, and transactions are each
isolated modules. JWT handles authentication, bcrypt handles password hashing,
and I added RBAC so only admins can access user management endpoints.
Transactions validate card ownership and card status before logging.
Everything is Dockerized, and I wrote Jest + Supertest integration tests
covering happy paths and failure cases like blocked cards.

### Deep Technical Points

- JWT payload contains userId and role - no DB call needed on every request
- authorize() middleware is a higher-order function returning a middleware
- Transaction failure (blocked card) is still logged to DB for audit trail
- Card details are scoped per user - cross-user access returns 404 not 403
  to avoid enumeration attacks
- Centralized error middleware prevents stack traces leaking to clients

### Current Limitations

- CVV is stored in plain text (demo only)
- No HTTPS or rate limiting
- No refresh tokens
- No pagination on list endpoints
- JWT stored in localStorage (vulnerable to XSS in production)

### Production Improvements

- Encrypt card numbers (AES-256), tokenize CVV, use a PCI-compliant vault
- Replace localStorage JWT with HttpOnly cookies
- Add Redis for token blacklisting on logout
- Add rate limiting with express-rate-limit
- Add pagination and filtering on card and transaction endpoints
- Add input validation with Zod or Joi
- Set up CI/CD pipeline with GitHub Actions
