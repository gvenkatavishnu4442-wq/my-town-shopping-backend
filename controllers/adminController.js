import User from "../models/User.js";
import Product from "../models/Product.js";
import Shop from "../models/Shop.js";
import Order from "../models/Order.js";

export const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalProducts = await Product.countDocuments();

    const totalShops = await Shop.countDocuments();

    const totalOrders = await Order.countDocuments();

    res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        totalProducts,
        totalShops,
        totalOrders,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};