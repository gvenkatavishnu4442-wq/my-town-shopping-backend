import Shop from "../models/Shop.js";

// Add Shop
export const addShop = async (req, res) => {
  try {
    const shop = await Shop.create(req.body);

    res.status(201).json({
      success: true,
      message: "Shop Added Successfully",
      shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Shops
export const getShops = async (req, res) => {
  try {
    const shops = await Shop.find();

    res.status(200).json({
      success: true,
      count: shops.length,
      shops,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Shop
export const getShopById = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop Not Found",
      });
    }

    res.status(200).json({
      success: true,
      shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Shop
export const updateShop = async (req, res) => {
  try {
    const shop = await Shop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Shop Updated Successfully",
      shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Shop
export const deleteShop = async (req, res) => {
  try {
    const shop = await Shop.findByIdAndDelete(req.params.id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Shop Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};