import ProductModel from "../models/product.model.js";
import OrderModel from "../models/order.model.js";
import UserModel from "../models/user.model.js";
import uploadImageClodinary from "../utils/uploadImageClodinary.js";

// Create a new product
export const createProduct = async (request, response) => {
  try {
    const {
      name,
      description,
      price,
      category,
      stock,
      unit,
      discount,
      more_details,
      subCategory
    } = request.body;

    // Validate required fields
    if (!name || !description || !price || !category || !stock) {
      return response.status(400).json({
        message: "Please provide all required fields",
        error: true,
        success: false,
      });
    }

    // Process uploaded images
    let imageUrls = [];
    if (request.files && request.files.length > 0) {
      for (let i = 0; i < request.files.length; i++) {
        const uploadedImage = await uploadImageClodinary(request.files[i]);
        imageUrls.push(uploadedImage.url);
      }
    }

    // Create product with vendorId
    const product = new ProductModel({
      name,
      description,
      price,
      category,
      stock,
      unit: unit || "",
      discount: discount || 0,
      more_details: more_details || {},
      subCategory: subCategory || [],
      image: imageUrls,
      vendorId: request.userId, // Get vendorId from authenticated user
    });

    const savedProduct = await product.save();

    return response.status(201).json({
      message: "Product created successfully",
      error: false,
      success: true,
      data: savedProduct,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Get vendor's products
export const getVendorProducts = async (request, response) => {
  try {
    const { page = 1, limit = 10, search } = request.query;
    const skip = (page - 1) * limit;

    // Build query
    let query = { vendorId: request.userId };
    
    if (search) {
      query.$text = { $search: search };
    }

    // Get products
    const products = await ProductModel.find(query)
      .skip(skip)
      .limit(limit)
      .populate("category subCategory")
      .sort({ createdAt: -1 });

    // Get total count
    const totalCount = await ProductModel.countDocuments(query);

    return response.json({
      message: "Products fetched successfully",
      error: false,
      success: true,
      data: products,
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Update vendor's product
export const updateProduct = async (request, response) => {
  try {
    const productId = request.params.id;
    const {
      name,
      description,
      price,
      category,
      stock,
      unit,
      discount,
      more_details,
      subCategory,
      publish
    } = request.body;

    // Check if product exists and belongs to vendor
    const product = await ProductModel.findOne({
      _id: productId,
      vendorId: request.userId,
    });

    if (!product) {
      return response.status(404).json({
        message: "Product not found or you don't have permission to update it",
        error: true,
        success: false,
      });
    }

    // Process uploaded images if any
    let imageUrls = product.image;
    if (request.files && request.files.length > 0) {
      imageUrls = [];
      for (let i = 0; i < request.files.length; i++) {
        const uploadedImage = await uploadImageClodinary(request.files[i]);
        imageUrls.push(uploadedImage.url);
      }
    }

    // Update product
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      productId,
      {
        name: name || product.name,
        description: description || product.description,
        price: price || product.price,
        category: category || product.category,
        stock: stock || product.stock,
        unit: unit !== undefined ? unit : product.unit,
        discount: discount !== undefined ? discount : product.discount,
        more_details: more_details || product.more_details,
        subCategory: subCategory || product.subCategory,
        image: imageUrls,
        publish: publish !== undefined ? publish : product.publish,
      },
      { new: true }
    );

    return response.json({
      message: "Product updated successfully",
      error: false,
      success: true,
      data: updatedProduct,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Delete vendor's product
export const deleteProduct = async (request, response) => {
  try {
    const productId = request.params.id;

    // Check if product exists and belongs to vendor
    const product = await ProductModel.findOne({
      _id: productId,
      vendorId: request.userId,
    });

    if (!product) {
      return response.status(404).json({
        message: "Product not found or you don't have permission to delete it",
        error: true,
        success: false,
      });
    }

    // Delete product
    await ProductModel.findByIdAndDelete(productId);

    return response.json({
      message: "Product deleted successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Get vendor's orders
export const getVendorOrders = async (request, response) => {
  try {
    const { page = 1, limit = 10, status } = request.query;
    const skip = (page - 1) * limit;

    // Build query to find orders containing vendor's products
    let query = {
      "items.vendorId": request.userId
    };

    if (status) {
      query.status = status;
    }

    // Get orders
    const orders = await OrderModel.find(query)
      .skip(skip)
      .limit(limit)
      .populate("userId", "name email mobile")
      .sort({ createdAt: -1 });

    // Filter items to only include those belonging to the vendor
    const vendorOrders = orders.map(order => {
      const vendorItems = order.items.filter(item => 
        item.vendorId.toString() === request.userId.toString()
      );
      
      return {
        ...order.toObject(),
        items: vendorItems
      };
    });

    // Get total count
    const totalCount = await OrderModel.countDocuments(query);

    return response.json({
      message: "Orders fetched successfully",
      error: false,
      success: true,
      data: vendorOrders,
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Update order status for a specific product
export const updateOrderStatus = async (request, response) => {
  try {
    const { orderId, productId } = request.params;
    const { status } = request.body;

    // Validate status
    const validStatuses = ['placed', 'shipped', 'delivered'];
    if (!validStatuses.includes(status)) {
      return response.status(400).json({
        message: "Invalid status. Must be one of: placed, shipped, delivered",
        error: true,
        success: false,
      });
    }

    // Find the order
    const order = await OrderModel.findById(orderId);
    
    if (!order) {
      return response.status(404).json({
        message: "Order not found",
        error: true,
        success: false,
      });
    }

    // Find the item in the order
    const itemIndex = order.items.findIndex(
      item => 
        item._id.toString() === productId && 
        item.vendorId.toString() === request.userId.toString()
    );

    if (itemIndex === -1) {
      return response.status(404).json({
        message: "Product not found in order or you don't have permission to update it",
        error: true,
        success: false,
      });
    }

    // Update the item status
    order.items[itemIndex].status = status;
    
    // Save the updated order
    const updatedOrder = await order.save();

    return response.json({
      message: "Order status updated successfully",
      error: false,
      success: true,
      data: updatedOrder,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Get vendor earnings report
export const getVendorEarnings = async (request, response) => {
  try {
    // Get all orders containing vendor's products
    const orders = await OrderModel.find({
      "items.vendorId": request.userId,
      status: "delivered"
    }).populate("userId", "name email");

    // Calculate earnings
    let totalSales = 0;
    let productEarnings = {};
    let recentTransactions = [];

    orders.forEach(order => {
      // Filter items to only include those belonging to the vendor
      const vendorItems = order.items.filter(item => 
        item.vendorId.toString() === request.userId.toString()
      );

      vendorItems.forEach(item => {
        // Add to total sales
        totalSales += item.total;

        // Add to product earnings
        if (!productEarnings[item.name]) {
          productEarnings[item.name] = {
            quantity: 0,
            revenue: 0
          };
        }
        productEarnings[item.name].quantity += item.quantity;
        productEarnings[item.name].revenue += item.total;

        // Add to recent transactions
        recentTransactions.push({
          orderId: order.orderId,
          productName: item.name,
          quantity: item.quantity,
          amount: item.total,
          customer: order.userId.name,
          date: order.createdAt
        });
      });
    });

    // Sort recent transactions by date and limit to 10
    recentTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    recentTransactions = recentTransactions.slice(0, 10);

    return response.json({
      message: "Earnings report fetched successfully",
      error: false,
      success: true,
      data: {
        totalSales,
        productEarnings,
        recentTransactions
      }
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};

// Get vendor payment details
export const getVendorPaymentDetails = async (request, response) => {
  try {
    const { page = 1, limit = 10, status } = request.query;
    const skip = (page - 1) * limit;

    // Build query to find orders containing vendor's products with payment information
    let query = {
      "items.vendorId": request.userId
    };

    if (status) {
      query.payment_status = status;
    }

    // Get orders with payment details
    const orders = await OrderModel.find(query)
      .skip(skip)
      .limit(limit)
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    // Filter items to only include those belonging to the vendor and add payment details
    const vendorOrders = orders.map(order => {
      const vendorItems = order.items.filter(item => 
        item.vendorId.toString() === request.userId.toString()
      );
      
      return {
        ...order.toObject(),
        items: vendorItems,
        paymentId: order.paymentId,
        payment_status: order.payment_status
      };
    });

    // Get total count
    const totalCount = await OrderModel.countDocuments(query);

    return response.json({
      message: "Payment details fetched successfully",
      error: false,
      success: true,
      data: vendorOrders,
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal server error",
      error: true,
      success: false,
    });
  }
};
