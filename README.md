# Multi-Vendor E-commerce

A full-stack multi-vendor e-commerce marketplace built using the MERN stack. The platform is designed to support customers, sellers, and administrators.

## Tech Stack

**Frontend**
- React.js
- Vite
- Redux Toolkit
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Implemented Features

### Authentication
- User registration with input validation.
- User login with email and password.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based authentication.
- Protected user authentication middleware.
- Fetch authenticated user details.
- User logout.

### Seller Management

- Seller application submission.
- Duplicate application prevention
- Rejected application re-submission
- Seller application status tracking
- Seller approval/rejection
## API Endpoints

Base URL: `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login an existing user |
| GET | `/getme` | Get authenticated user details |
| POST | `/logout` | Logout user |


## Project Structure

```text
multi-vendor-ecommerce/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── validators/
│
└── frontend/
    └── src/
        ├── app/
        ├── features/
        └── services/
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sabilshaikh/multi-vendor-ecommerce.git
cd multi-vendor-ecommerce
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder and configure the required environment variables.

Never commit your actual `.env` file or expose secret keys.

### 5. Run the application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

## Project Status

Currently under development. Authentication APIs are implemented and tested. More marketplace features will be added progressively.