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