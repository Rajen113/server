/**
 * Test script for vendor payment integration
 * This script tests the vendor payment details endpoint
 */

import axios from 'axios';

// Base URL for the API
const BASE_URL = 'http://localhost:8080/api';

// Test vendor credentials (replace with actual test vendor credentials)
const testVendor = {
  email: 'vendor@example.com',
  password: 'vendorpassword123'
};

let vendorAuthToken = '';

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

// Main function to run tests
async function runTests() {
  console.log('Starting vendor payment integration tests...\n');
  
  // Test 1: Login vendor
  await loginVendor();
  
  // Wait a bit after login
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 2: Get vendor payment details
  await getVendorPaymentDetails();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Test 3: Get vendor earnings
  await getVendorEarnings();
  
  console.log('\nVendor payment integration tests completed.');
}

// Run the tests
runTests();
