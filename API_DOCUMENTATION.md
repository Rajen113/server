# API Documentation

## Overview
This document provides detailed information about the API endpoints available in the server application. The API is built with Express.js and uses MongoDB with Mongoose for data storage.

## Base URL
```
http://localhost:8080/api
```

## Full URLs and Example Dummy Data for Postman

### User Management

#### Register User
- **Full URL**: `http://localhost:8080/api/user/register`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Content-Type: application/json`
- **Body Example**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "USER" // Optional, defaults to "USER" if not provided
  }
  ```

#### Register Vendor
- **Full URL**: `http://localhost:8080/api/user/register`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Content-Type: application/json`
- **Body Example**:
  ```json
  {
    "name": "Vendor Name",
    "email": "vendor@example.com",
    "password": "vendorpassword123",
    "role": "VENDOR"
  }
  ```

#### Verify Email
- **Full URL**: `http://localhost:8080/api/user/verify-email`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Content-Type: application/json`
- **Body Example**:
  ```json
  {
    "code": "60d0fe4f5311236168a109ca"
  }
  ```

#### Login
- **Full URL**: `http://localhost:8080/api/user/login`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Content-Type: application/json`
- **Body Example**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

#### Create Booking
- **Full URL**: `http://localhost:8080/api/booking/`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: 
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`
- **Body Example**:
  ```json
  {
    "serviceType": "Catering",
    "date": "2024-07-01",
    "timeSlot": "10:00-12:00",
    "location": "123 Test Street"
  }
  ```

#### Get User Bookings
- **Full URL**: `http://localhost:8080/api/booking/my`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`

#### Cancel Booking
- **Full URL**: `http://localhost:8080/api/booking/cancel/:id`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`

### Vendor Management

#### Register Vendor
To register a vendor, first register as a regular user using the Register User endpoint, then update the user's role to "VENDOR" in the database.

#### Login as Vendor
- **Full URL**: `http://localhost:8080/api/user/login`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Content-Type: application/json`
- **Body Example**:
  ```json
  {
    "email": "vendor@example.com",
    "password": "vendorpassword123"
  }
  ```

#### Create Product (Vendor)
- **Full URL**: `http://localhost:8080/api/vendor/products`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: 
  - `Content-Type: multipart/form-data`
  - `Authorization: Bearer <token>`
- **Form Data**:
  - `name`: Product name
  - `description`: Product description
  - `price`: Product price
  - `category`: Category ID (array)
  - `stock`: Available stock
  - `unit`: Unit of measurement (optional)
  - `discount`: Discount percentage (optional)
  - `more_details`: Additional details (JSON, optional)
  - `subCategory`: Sub-category ID (array, optional)
  - `image`: Product images (multiple files)

#### Get Vendor Products
- **Full URL**: `http://localhost:8080/api/vendor/products`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Query Parameters**:
  - `page`: Page number (optional, default: 1)
  - `limit`: Number of items per page (optional, default: 10)
  - `search`: Search term (optional)

#### Update Product (Vendor)
- **Full URL**: `http://localhost:8080/api/vendor/products/:id`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: 
  - `Content-Type: multipart/form-data`
  - `Authorization: Bearer <token>`
- **Form Data**:
  - `name`: Product name (optional)
  - `description`: Product description (optional)
  - `price`: Product price (optional)
  - `category`: Category ID (array, optional)
  - `stock`: Available stock (optional)
  - `unit`: Unit of measurement (optional)
  - `discount`: Discount percentage (optional)
  - `more_details`: Additional details (JSON, optional)
  - `subCategory`: Sub-category ID (array, optional)
  - `publish`: Publish status (boolean, optional)
  - `image`: Product images (multiple files, optional)

#### Delete Product (Vendor)
- **Full URL**: `http://localhost:8080/api/vendor/products/:id`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`

#### Get Vendor Orders
- **Full URL**: `http://localhost:8080/api/vendor/orders`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Query Parameters**:
  - `page`: Page number (optional, default: 1)
  - `limit`: Number of items per page (optional, default: 10)
  - `status`: Order status filter (optional: placed, shipped, delivered)

#### Update Order Status
- **Full URL**: `http://localhost:8080/api/vendor/orders/:orderId/products/:productId/status`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: 
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`
- **Body Example**:
  ```json
  {
    "status": "shipped"
  }
  ```

#### Get Vendor Earnings
- **Full URL**: `http://localhost:8080/api/vendor/earnings`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`

#### Get Vendor Payment Details
- **Full URL**: `http://localhost:8080/api/vendor/payment-details`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Query Parameters**:
  - `page`: Page number (optional, default: 1)
  - `limit`: Number of items per page (optional, default: 10)
  - `status`: Payment status filter (optional)
  }

## Authentication
Most endpoints require authentication using JWT tokens. Tokens are provided in the response when logging in and should be included in the `Authorization` header or as cookies.

## Endpoints


### User Management

#### Register User
- **URL**: `/user/register`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "User register successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Verify Email
- **URL**: `/user/verify-email`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "code": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Email verified successfully",
    "error": false,
    "success": true
  }
  ```

#### Login
- **URL**: `/user/login`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Login successfully",
    "error": false,
    "success": true,
    "data": {
      "accesstoken": "string",
      "refreshToken": "string"
    }
  }
  ```

#### Logout
- **URL**: `/user/logout`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Logout successfully",
    "error": false,
    "success": true
  }
  ```

#### Upload Avatar
- **URL**: `/user/upload-avatar`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Form-data with `avatar` field containing the image file
- **Response**:
  ```json
  {
    "message": "upload profile",
    "success": true,
    "error": false,
    "data": {
      "_id": "string",
      "avatar": "string"
    }
  }
  ```

#### Update User Details
- **URL**: `/user/update-user`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "string (optional)",
    "email": "string (optional)",
    "mobile": "string (optional)",
    "password": "string (optional)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Updated successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Forgot Password
- **URL**: `/user/forgot-password`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "email": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "check your email",
    "error": false,
    "success": true
  }
  ```

#### Verify Forgot Password OTP
- **URL**: `/user/verify-forgot-password-otp`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "email": "string",
    "otp": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Verify otp successfully",
    "error": false,
    "success": true
  }
  ```

#### Reset Password
- **URL**: `/user/reset-password`
- **Method**: `PUT`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "email": "string",
    "newPassword": "string",
    "confirmPassword": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Password updated successfully.",
    "error": false,
    "success": true
  }
  ```

#### Refresh Token
- **URL**: `/user/refresh-token`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**: `Authorization: Bearer <refreshToken>`
- **Response**:
  ```json
  {
    "message": "New Access token generated",
    "error": false,
    "success": true,
    "data": {
      "accessToken": "string"
    }
  }
  ```

#### Get User Details
- **URL**: `/user/user-details`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "User details",
    "data": {},
    "error": false,
    "success": true
  }
  ```

### Booking Management

#### Create Booking
- **URL**: `/booking/`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "serviceType": "string (Catering, Decoration, Travel)",
    "date": "string (YYYY-MM-DD)",
    "timeSlot": "string",
    "location": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Booking created successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Get User Bookings
- **URL**: `/booking/my`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Bookings fetched successfully",
    "error": false,
    "success": true,
    "data": []
  }
  ```

#### Cancel Booking
- **URL**: `/booking/cancel/:id`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Booking cancelled successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

### Category Management

#### Add Category
- **URL**: `/category/add-category`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "string",
    "image": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Category created successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Get Categories
- **URL**: `/category/get`
- **Method**: `GET`
- **Auth Required**: No
- **Response**:
  ```json
  {
    "message": "Category data",
    "error": false,
    "success": true,
    "data": []
  }
  ```

#### Update Category
- **URL**: `/category/update`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string",
    "name": "string (optional)",
    "image": "string (optional)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "updated successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Delete Category
- **URL**: `/category/delete`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Delete successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

### Sub Category Management

#### Add Sub Category
- **URL**: `/subcategory/add-subcategory`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "string",
    "image": "string",
    "category": "string (category ID)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Sub Category created successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Get Sub Categories
- **URL**: `/subcategory/get`
- **Method**: `GET`
- **Auth Required**: No
- **Response**:
  ```json
  {
    "message": "Sub Category data",
    "error": false,
    "success": true,
    "data": []
  }
  ```

#### Update Sub Category
- **URL**: `/subcategory/update`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string",
    "name": "string (optional)",
    "image": "string (optional)",
    "category": "string (optional, category ID)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "updated successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Delete Sub Category
- **URL**: `/subcategory/delete`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Delete successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

### Product Management

#### Create Product
- **URL**: `/product/create`
- **Method**: `POST`
- **Auth Required**: Yes (Admin)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "string",
    "image": ["string"],
    "category": ["string"],
    "subCategory": ["string"],
    "unit": "string",
    "stock": "number",
    "price": "number",
    "discount": "number",
    "description": "string",
    "more_details": "object"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Product Created Successfully",
    "data": {},
    "error": false,
    "success": true
  }
  ```

#### Get Products
- **URL**: `/product/get`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "page": "number (optional, default: 1)",
    "limit": "number (optional, default: 10)",
    "search": "string (optional)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Product data",
    "error": false,
    "success": true,
    "totalCount": "number",
    "totalNoPage": "number",
    "data": []
  }
  ```

#### Get Product by Category
- **URL**: `/product/get-product-by-category`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "id": "string (category ID)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "category product list",
    "data": [],
    "error": false,
    "success": true
  }
  ```

#### Get Product by Category and Sub Category
- **URL**: `/product/get-product-by-category-and-subCategory`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "categoryId": "string",
    "subCategoryId": "string",
    "page": "number (optional, default: 1)",
    "limit": "number (optional, default: 10)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Product list",
    "data": [],
    "totalCount": "number",
    "page": "number",
    "limit": "number",
    "success": true,
    "error": false
  }
  ```

#### Get Product Details
- **URL**: `/product/get-product-details`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "productId": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "product details",
    "data": {},
    "error": false,
    "success": true
  }
  ```

#### Update Product
- **URL**: `/product/update-product-details`
- **Method**: `PUT`
- **Auth Required**: Yes (Admin)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string",
    "name": "string (optional)",
    "image": ["string"] (optional),
    "category": ["string"] (optional),
    "subCategory": ["string"] (optional),
    "unit": "string (optional)",
    "stock": "number (optional)",
    "price": "number (optional)",
    "discount": "number (optional)",
    "description": "string (optional)",
    "more_details": "object (optional)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "updated successfully",
    "data": {},
    "error": false,
    "success": true
  }
  ```

#### Delete Product
- **URL**: `/product/delete-product`
- **Method**: `DELETE`
- **Auth Required**: Yes (Admin)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Delete successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Search Product
- **URL**: `/product/search-product`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:
  ```json
  {
    "search": "string",
    "page": "number (optional, default: 1)",
    "limit": "number (optional, default: 10)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Product data",
    "error": false,
    "success": true,
    "data": [],
    "totalCount": "number",
    "totalPage": "number",
    "page": "number",
    "limit": "number"
  }
  ```

### Cart Management

#### Add to Cart
- **URL**: `/cart/add`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "productId": "string",
    "quantity": "number"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Add to cart successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Get Cart
- **URL**: `/cart/get`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Cart data",
    "error": false,
    "success": true,
    "data": []
  }
  ```

#### Update Cart
- **URL**: `/cart/update`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string (cart item ID)",
    "quantity": "number"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Cart updated successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Delete Cart Item
- **URL**: `/cart/delete`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string (cart item ID)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Cart item deleted successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

### Address Management

#### Add Address
- **URL**: `/address/add`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "name": "string",
    "mobile": "string",
    "address": "string",
    "city": "string",
    "state": "string",
    "pincode": "string",
    "landmark": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Address added successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Get Addresses
- **URL**: `/address/get`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Address data",
    "error": false,
    "success": true,
    "data": []
  }
  ```

#### Update Address
- **URL**: `/address/update`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string",
    "name": "string (optional)",
    "mobile": "string (optional)",
    "address": "string (optional)",
    "city": "string (optional)",
    "state": "string (optional)",
    "pincode": "string (optional)",
    "landmark": "string (optional)"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Address updated successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Delete Address
- **URL**: `/address/delete`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "_id": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Address deleted successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

### Order Management

#### Cash on Delivery Order
- **URL**: `/order/cash-on-delivery`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "cartItem": ["object"],
    "address": "string (address ID)",
    "totalAmount": "number"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Order placed successfully",
    "error": false,
    "success": true,
    "data": {}
  }
  ```

#### Checkout (Stripe Payment)
- **URL**: `/order/checkout`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "cartItem": ["object"],
    "address": "string (address ID)",
    "totalAmount": "number"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Checkout session created",
    "error": false,
    "success": true,
    "data": {
      "id": "string (Stripe session ID)"
    }
  }
  ```

#### Get Order List
- **URL**: `/order/order-list`
- **Method**: `GET`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
  ```json
  {
    "message": "Order data",
    "error": false,
    "success": true,
    "data": []
  }
  ```

### File Upload

#### Upload File
- **URL**: `/file/upload`
- **Method**: `POST`
- **Auth Required**: Yes
- **Headers**: `Authorization: Bearer <token>`
- **Body**: Form-data with `file` field containing the file
- **Response**:
  ```json
  {
    "message": "File uploaded successfully",
    "error": false,
    "success": true,
    "data": {
      "url": "string"
    }
  }
  ```

## Error Responses
All endpoints may return the following error responses:

- **400 Bad Request**: When request data is invalid
  ```json
  {
    "message": "Error description",
    "error": true,
    "success": false
  }
  ```

- **401 Unauthorized**: When authentication fails
  ```json
  {
    "message": "Provide token",
    "error": true,
    "success": false
  }
  ```

- **500 Internal Server Error**: When server encounters an error
  ```json
  {
    "message": "Error description",
    "error": true,
    "success": false
  }
  ```

## Testing the API

### Using curl

Example of registering a user:
```bash
curl -X POST http://localhost:8080/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

Example of registering a vendor:
```bash
curl -X POST http://localhost:8080/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Vendor Name",
    "email": "vendor@example.com",
    "password": "vendorpassword123",
    "role": "VENDOR"
  }'
```

Example of logging in:
```bash
curl -X POST http://localhost:8080/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Using Postman

1. Set the request method and URL
2. Add headers as needed (Content-Type: application/json, Authorization: Bearer <token>)
3. Add request body in JSON format when required
4. Send the request and check the response

### Using the test script

The project includes a test script (test_api.js) that demonstrates how to test the API endpoints. To run the tests:

1. Make sure the server is running (`npm run dev`)
2. Execute the test script: `node test_api.js`

The test script will:
1. Register a user and a vendor
2. Log in as both user and vendor
3. Get user details
4. Update user details
5. Get categories
6. Create a product as a vendor using the new vendor API
7. Get vendor products
8. Create a booking as a user
9. Get user bookings
10. Cancel a booking
11. Get vendor orders
12. Get vendor earnings
13. Log out

This provides a comprehensive test of the API functionality, including the vendor features.
  }'
  }'

## Environment Variables

The API requires the following environment variables to be set in a `.env` file:

- `PORT`: Port number for the server (default: 8080)
- `MONGODB_URL`: MongoDB connection string
- `SECRET_KEY_ACCESS_TOKEN`: Secret key for JWT access token
- `SECRET_KEY_REFRESH_TOKEN`: Secret key for JWT refresh token
- `FRONTEND_URL`: Frontend application URL for CORS
- `CLOUDINARY_CLOUD_NAME`: Cloudinary cloud name for image uploads
- `CLOUDINARY_API_KEY`: Cloudinary API key
- `CLOUDINARY_API_SECRET`: Cloudinary API secret
- `STRIPE_SECRET_KEY`: Stripe secret key for payment processing
- `RESEND_API_KEY`: Resend API key for email sending

## Running the Server

To start the server in development mode:
```bash
npm run dev
```

To start the server in production mode:
```bash
npm start
