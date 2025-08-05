/**
 * Simple API Testing Script
 * This script demonstrates how to test some of the API endpoints
 */
 
import axios from 'axios';

// Base URL for the API
const BASE_URL = 'http://localhost:8080/api';

// Test data
const testUser = {
  name: 'Test User',
  email: 'test@example.com',
  password: 'testpassword123'
};

const testVendor = {
  name: 'Test Vendor',
  email: 'vendor@example.com',
  password: 'vendorpassword123',
  role: 'VENDOR'
};

let authToken = '';
let userId = '';
let vendorAuthToken = '';
let bookingId = '';

// Function to register a new user
async function registerUser() {
  try {
    console.log('Registering user...');
    const response = await axios.post(`${BASE_URL}/user/register`, testUser);
    console.log('Registration response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Registration error:', error.response?.data || error.message);
  }
}

// Function to register a new vendor
async function registerVendor() {
  try {
    console.log('Registering vendor...');
    const response = await axios.post(`${BASE_URL}/user/register`, testVendor);
    console.log('Vendor registration response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Vendor registration error:', error.response?.data || error.message);
  }
}

// Function to login user
async function loginUser() {
  try {
    console.log('Logging in user...');
    const response = await axios.post(`${BASE_URL}/user/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('Login response:', response.data);
    
    // Save auth token for future requests
    if (response.data.data && response.data.data.accesstoken) {
      authToken = response.data.data.accesstoken;
      console.log('Auth token saved');
    }
    
    return response.data;
  } catch (error) {
    console.error('Login error:', error.response?.data || error.message);
  }
}

// Function to login vendor
async function loginVendor() {
  try {
    console.log('Logging in vendor...');
    const response = await axios.post(`${BASE_URL}/user/login`, {
      email: testVendor.email,
      password: testVendor.password
    });
    console.log('Vendor login response:', response.data);
    
    // Save vendor auth token for future requests
    if (response.data.data && response.data.data.accesstoken) {
      vendorAuthToken = response.data.data.accesstoken;
      console.log('Vendor auth token saved');
    }
    
    return response.data;
  } catch (error) {
    console.error('Vendor login error:', error.response?.data || error.message);
  }
}

// Function to get user details
async function getUserDetails() {
  try {
    console.log('Getting user details...');
    const response = await axios.get(`${BASE_URL}/user/user-details`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('User details response:', response.data);
    
    // Save user ID for future use
    if (response.data.data && response.data.data._id) {
      userId = response.data.data._id;
      console.log('User ID saved:', userId);
    }
    
    return response.data;
  } catch (error) {
    console.error('Get user details error:', error.response?.data || error.message);
  }
}

// Function to update user details
async function updateUserDetails() {
  try {
    console.log('Updating user details...');
    const response = await axios.put(`${BASE_URL}/user/update-user`, {
      name: 'Updated Test User',
      mobile: '1234567890'
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('Update user details response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Update user details error:', error.response?.data || error.message);
  }
}

// Function to get categories
async function getCategories() {
  try {
    console.log('Getting categories...');
    const response = await axios.get(`${BASE_URL}/category/get`);
    console.log('Categories response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get categories error:', error.response?.data || error.message);
  }
}

// Function to logout user
async function logoutUser() {
  try {
    console.log('Logging out user...');
    const response = await axios.get(`${BASE_URL}/user/logout`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('Logout response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Logout error:', error.response?.data || error.message);
  }
}

// Function to create a product as a vendor (using new vendor API)
async function createProductAsVendor() {
  try {
    console.log('Creating product as vendor...');
    const productData = {
      name: "Test Product",
      description: "This is a test product",
      price: 50.00,
      category: ["60d0fe4f5311236168a109ca"],
      subCategory: ["60d0fe4f5311236168a109cb"],
      stock: 100,
      unit: "kg",
      discount: 10,
      more_details: {
        color: "red",
        size: "large"
      }
    };
    const response = await axios.post(`${BASE_URL}/vendor/products`, productData, {
      headers: {
        'Authorization': `Bearer ${vendorAuthToken}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Create product response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Create product error:', error.response?.data || error.message);
  }
}

// Function to get vendor products
async function getVendorProducts() {
  try {
    console.log('Getting vendor products...');
    const response = await axios.get(`${BASE_URL}/vendor/products`, {
      headers: {
        'Authorization': `Bearer ${vendorAuthToken}`
      }
    });
    console.log('Vendor products response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get vendor products error:', error.response?.data || error.message);
  }
}

// Function to get vendor orders
async function getVendorOrders() {
  try {
    console.log('Getting vendor orders...');
    const response = await axios.get(`${BASE_URL}/vendor/orders`, {
      headers: {
        'Authorization': `Bearer ${vendorAuthToken}`
      }
    });
    console.log('Vendor orders response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get vendor orders error:', error.response?.data || error.message);
  }
}

// Function to get vendor earnings
async function getVendorEarnings() {
  try {
    console.log('Getting vendor earnings...');
    const response = await axios.get(`${BASE_URL}/vendor/earnings`, {
      headers: {
        'Authorization': `Bearer ${vendorAuthToken}`
      }
    });
    console.log('Vendor earnings response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get vendor earnings error:', error.response?.data || error.message);
  }
}

// Function to get vendor payment details
async function getVendorPaymentDetails() {
  try {
    console.log('Getting vendor payment details...');
    const response = await axios.get(`${BASE_URL}/vendor/payment-details`, {
      headers: {
        'Authorization': `Bearer ${vendorAuthToken}`
      }
    });
    console.log('Vendor payment details response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get vendor payment details error:', error.response?.data || error.message);
  }
}

// Booking API test functions

// Function to create a booking
async function testCreateBooking() {
  try {
    console.log('Creating a booking...');
    const bookingData = {
      serviceType: "Catering",
      date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // tomorrow's date
      timeSlot: "10:00-12:00",
      location: "123 Test Street"
    };
    const response = await axios.post(`${BASE_URL}/booking/`, bookingData, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('Create booking response:', response.data);
    if (response.data.data && response.data.data._id) {
      bookingId = response.data.data._id;
      console.log('Booking ID saved:', bookingId);
    }
    return response.data;
  } catch (error) {
    console.error('Create booking error:', error.response?.data || error.message);
  }
}

// Function to get user bookings
async function testGetUserBookings() {
  try {
    console.log('Getting user bookings...');
    const response = await axios.get(`${BASE_URL}/booking/my`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('User bookings response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Get user bookings error:', error.response?.data || error.message);
  }
}

// Function to cancel a booking
async function testCancelBooking() {
  try {
    if (!bookingId) {
      console.log('No booking ID available to cancel');
      return;
    }
    console.log('Cancelling booking...');
    const response = await axios.put(`${BASE_URL}/booking/cancel/${bookingId}`, {}, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('Cancel booking response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Cancel booking error:', error.response?.data || error.message);
  }
}

// Main function to run tests
async function runTests() {
  console.log('Starting API tests...\n');
  
  // Test 1: Register user
  await registerUser();
  
  // Wait a bit for registration to complete
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 2: Register vendor
  await registerVendor();
  
  // Wait a bit for registration to complete
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 3: Login user
  await loginUser();
  
  // Wait a bit after login
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 4: Login vendor
  await loginVendor();
  
  // Wait a bit after login
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 5: Get user details
  await getUserDetails();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 6: Update user details
  await updateUserDetails();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 7: Get categories
  await getCategories();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 8: Create product as vendor
  await createProductAsVendor();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 9: Get vendor products
  await getVendorProducts();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Booking API tests
  await testCreateBooking();
  await new Promise(resolve => setTimeout(resolve, 2000));
  await testGetUserBookings();
  await new Promise(resolve => setTimeout(resolve, 2000));
  await testCancelBooking();
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 10: Get vendor orders
  await getVendorOrders();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 11: Get vendor earnings
  await getVendorEarnings();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 12: Get vendor payment details
  await getVendorPaymentDetails();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 13: Logout user
  await logoutUser();
  
  console.log('\nAPI tests completed.');
}

// Run the tests
runTests();
