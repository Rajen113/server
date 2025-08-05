# API Testing Guide

## Overview
This guide explains how to test the API endpoints of the server application.

## Prerequisites
- Node.js installed
- MongoDB database running
- Environment variables configured in `.env` file

## Installation
1. Navigate to the server directory:
   ```
   cd server/server
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running the Server
To start the server in development mode:
```
npm run dev
```

The server will start on port 8080 by default.

## Testing the API

### Using the Test Script
A test script is provided to demonstrate how to interact with the API:

1. Make sure the server is running

2. Run the test script:
   ```
   node test_api.js
   ```

This script will perform the following actions:
- Register a new user
- Login with the user credentials
- Get user details
- Update user details
- Get categories
- Logout

### Manual Testing with curl

#### Register a User
```bash
curl -X POST http://localhost:8080/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:8080/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get User Details (requires authentication)
```bash
curl -X GET http://localhost:8080/api/user/user-details \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Get Categories (no authentication required)
```bash
curl -X GET http://localhost:8080/api/category/get
```

#### Forgot Password
```bash
curl -X POST http://localhost:8080/api/user/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com"
  }'
```

#### Verify Forgot Password OTP
```bash
curl -X POST http://localhost:8080/api/user/verify-forgot-password-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "otp": "123456"
  }'
```

### Using Postman

1. Import the API endpoints from the documentation
2. Set up environment variables for base URL and auth token
3. Configure headers:
   - Content-Type: application/json
   - Authorization: Bearer {{token}} (for authenticated endpoints)
4. Send requests and observe responses

## Authentication

Most endpoints require authentication using JWT tokens. To authenticate:

1. Register or login to get an access token
2. Include the token in the Authorization header:
   ```
   Authorization: Bearer YOUR_ACCESS_TOKEN
   ```

## Common Response Codes

- 200: Success
- 400: Bad Request (invalid input)
- 401: Unauthorized (missing or invalid authentication)
- 404: Not Found
- 500: Internal Server Error

## Troubleshooting

### Server Won't Start
- Check that MongoDB is running
- Verify environment variables are set correctly
- Check for port conflicts

### Authentication Errors
- Ensure you're including the Authorization header
- Check that your token is valid and not expired
- Try logging in again to get a new token

### Database Connection Issues
- Verify MongoDB URL in .env file
- Check that MongoDB service is running
- Ensure network connectivity to database

## Running Tests

To run the automated test script:
```
node test_api.js
```

This will execute a series of API calls and display the responses.

## API Documentation

For detailed information about all endpoints, request/response formats, and error codes, refer to the [API_DOCUMENTATION.md](API_DOCUMENTATION.md) file.
