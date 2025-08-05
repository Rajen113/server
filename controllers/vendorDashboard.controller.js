const Product = require('../models/product.model');
const Order = require('../models/order.model');
const User = require('../models/user.model');
const redis = require('../config/redis');

exports.getVendorDashboardData = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const { page = 1, limit = 10 } = req.query;
    const cacheKey = `vendor_dashboard:${vendorId}:${page}:${limit}`;

    // Check cache first
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      return res.status(200).json({
        success: true,
        data: JSON.parse(cachedData),
        cached: true
      });
    }

    // Get products with pagination
    const products = await Product.find({ vendorId })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get orders with pagination
    const orders = await Order.find({ 'products.vendorId': vendorId })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('userId', 'name email')
      .exec();

    // Calculate earnings and get counts
    const deliveredOrders = await Order.find({ 
      'products.vendorId': vendorId, 
      status: 'delivered' 
    });
    
    const totalEarnings = deliveredOrders.reduce((sum, order) => {
      const vendorProducts = order.products.filter(p => p.vendorId.equals(vendorId));
      return sum + vendorProducts.reduce((s, p) => s + (p.price * p.quantity), 0);
    }, 0);

    const productCount = await Product.countDocuments({ vendorId });
    const orderCount = await Order.countDocuments({ 'products.vendorId': vendorId });

    // Get monthly earnings
    const monthlyEarnings = await Order.aggregate([
      { 
        $match: { 
          'products.vendorId': vendorId,
          status: 'delivered',
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) }
        }
      },
      {
        $unwind: '$products'
      },
      {
        $match: {
          'products.vendorId': vendorId
        }
      },
      {
        $group: {
          _id: { 
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          earnings: { $sum: { $multiply: ['$products.price', '$products.quantity'] } }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      },
      {
        $project: {
          _id: 0,
          month: { 
            $dateToString: { 
              format: '%Y-%m', 
              date: { 
                $dateFromParts: { 
                  year: '$_id.year', 
                  month: '$_id.month' 
                } 
              } 
            } 
          },
          earnings: 1
        }
      }
    ]);

    // Get top selling products
    const topProducts = await Order.aggregate([
      {
        $unwind: '$products'
      },
      {
        $match: {
          'products.vendorId': vendorId,
          status: 'delivered'
        }
      },
      {
        $group: {
          _id: '$products.product',
          name: { $first: '$products.name' },
          sales: { $sum: '$products.quantity' }
        }
      },
      {
        $sort: { sales: -1 }
      },
      {
        $limit: 5
      },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'productDetails'
        }
      },
      {
        $unwind: '$productDetails'
      },
      {
        $project: {
          name: '$productDetails.name',
          sales: 1,
          image: { $arrayElemAt: ['$productDetails.images', 0] }
        }
      }
    ]);

    const responseData = {
      products: {
        items: products,
        total: productCount,
        page: Number(page),
        pages: Math.ceil(productCount / limit)
      },
      orders: {
        items: orders,
        total: orderCount,
        page: Number(page),
        pages: Math.ceil(orderCount / limit)
      },
      earnings: totalEarnings,
      monthlyEarnings,
      topProducts,
      stats: {
        pendingOrders: await Order.countDocuments({ 
          'products.vendorId': vendorId,
          status: 'placed'
        }),
        completedOrders: await Order.countDocuments({ 
          'products.vendorId': vendorId,
          status: 'delivered'
        }),
        lowStockProducts: await Product.countDocuments({
          vendorId,
          stock: { $lt: 5 }
        })
      }
    };

    // Cache the response for 5 minutes
    await redis.setex(cacheKey, 300, JSON.stringify(responseData));

    res.status(200).json({
      success: true,
      data: responseData,
      cached: false
    });

  } catch (error) {
    console.error('Error fetching vendor dashboard data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data'
    });
  }
};
