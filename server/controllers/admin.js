const orderSchema = require("../models/order");
const userSchema = require("../models/user");
const categorySchema = require("../models/category");
const productSchema = require("../models/product");

const GetUsers = async (req, res) => {
  try {
    const users = await userSchema.find({ role: req.params.user });
    res.json({ success: true, users });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const InsertCategory = async (req, res) => {
  try {
    const { title } = req.body;
    const checkCategory = await categorySchema.findOne({ title });
    if (checkCategory) {
      res.json({ success: false, message: "Category exists!" });
    } else {
      const newCategory = await new categorySchema({
        title,
      }).save();
      res.json({ success: true, message: "Category inserted!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const updateCategory = async (req, res) => {
  try {
    const checkCategory = await categorySchema.findById(req.params.id);
    if (!checkCategory) {
      res.json({ success: false, message: "Category does not exists!" });
    } else {
      const { title, status } = req.body;
      const modifiedCategory = {};
      if (title) {
        modifiedCategory.title = title;
      }
      if (status) {
        modifiedCategory.status = status;
      }
      await categorySchema.findByIdAndUpdate(req.params.id, {
        $set: modifiedCategory,
      });
      res.json({ success: true, message: "Category updated!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const deleteCategory = async (req, res) => {
  try {
    const checkCategory = await categorySchema.findById(req.params.id);
    if (!checkCategory) {
      res.json({ success: false, message: "Category does not exists!" });
    } else {
      await categorySchema.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Category deleted!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const ViewCategories = async (req, res) => {
  try {
    const checkCategory = await categorySchema.find();
    res.json({ success: true, categories: checkCategory });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const InsertProduct = async (req, res) => {
  try {
    const { category, title, price, unit, description } = req.body;
    const picture = req?.file?.filename;
    const checkProduct = await productSchema.findOne({ title, category });
    if (checkProduct) {
      res.json({ success: false, message: "Product exists!" });
    } else {
      const newProduct = await new productSchema({
        category,
        title,
        picture,
        price,
        unitOfMeasure: unit,
        description,
      }).save();
      res.json({ success: true, message: "Product inserted!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const ViewProducts = async (req, res) => {
  try {
    const checkProduct = await productSchema.find().populate("category");
    res.json({ success: true, products: checkProduct });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const checkProduct = await productSchema.findById(req.params.id);
    if (!checkProduct) {
      res.json({ success: false, message: "Product does not exists!" });
    } else {
      await productSchema.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: "Product deleted!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const updateProduct = async (req, res) => {
  try {
    const checkProduct = await productSchema.findById(req.params.id);
    if (!checkProduct) {
      res.json({ success: false, message: "Product does not exists!" });
    } else {
      const { title, category, price, unitOfMeasure, description, status } =
        req.body;
      const picture = req?.file?.filename;
      const modifiedProduct = {};
      if (title) {
        modifiedProduct.title = title;
      }
      if (category) {
        modifiedProduct.category = category;
      }
      if (price) {
        modifiedProduct.price = price;
      }
      if (unitOfMeasure) {
        modifiedProduct.unitOfMeasure = unitOfMeasure;
      }
      if (status) {
        modifiedProduct.status = status;
      }
      if (description) {
        modifiedProduct.description = description;
      }
      if (picture) {
        modifiedProduct.picture = picture;
      }
      await productSchema.findByIdAndUpdate(req.params.id, {
        $set: modifiedProduct,
      });
      res.json({ success: true, message: "Product updated!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await orderSchema
      .find()
      .populate("user")
      .populate({
        path: "products.product",
        populate: {
          path: "category", // populating category inside product
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res
      .status(500)
      .json({ success: false, message: "Some internal error occurred!" });
  }
};

const updateOrder = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const updatedOrder = await orderSchema
      .findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      )
      .populate("user")
      .populate("products.product");

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    // Total Customers
    const totalCustomers = await userSchema.countDocuments({
      role: "customer",
      status: "Active",
    });

    // Total Employees
    const totalEmployees = await userSchema.countDocuments({
      role: "employee",
      status: "Active",
    });

    // Total Orders
    const totalOrders = await orderSchema.countDocuments({
      status: "Delivered",
    });

    // Total Revenue (from completed payments)
    const revenueResult = await orderSchema.aggregate([
      { $match: { paymentStatus: "paid" } },
      {
        $group: {
          _id: null,
          total: {
            $sum: {
              $sum: {
                $map: {
                  input: "$products",
                  as: "p",
                  in: { $multiply: ["$$p.price", "$$p.quantity"] },
                },
              },
            },
          },
        },
      },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Recent Orders (latest 5)
    const recentOrdersData = await orderSchema
      .find({ status: { $ne: "Cancelled" } }) // Exclude cancelled
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name")
      .lean();

    const recentOrders = recentOrdersData.map((order, i) => {
      // console.log(order);
      const amount = order.products.reduce(
        (sum, p) => sum + p.price * p.quantity,
        0
      );
      return {
        id: `ORD-${String(order._id).slice(-4).toUpperCase()}`, // you can customize this
        customer: order.name || order.user?.name || "Unknown",
        amount: parseFloat(amount.toFixed(2)),
        status: order.status || "Pending",
        date: order.createdAt.toISOString().split("T")[0], // e.g. "2024-06-15"
        items: order.products.length,
      };
    });

    res.json({
      success: true,
      totalCustomers,
      totalEmployees,
      totalOrders,
      totalRevenue,
      recentOrders,
    });
  } catch (error) {
    console.error("Error in getDashboardStats:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getOrderFeedbacks = async (req, res) => {
  try {
    const feedbacks = await orderSchema
      .find(
        {
          rating: { $exists: true, $ne: null, $ne: "" },
        },
        {
          name: 1,
          email: 1,
          products: 1,
          feedback: 1,
          rating: 1,
          createdAt: 1,
        }
      )
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, data: feedbacks });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    res.json({ success: false, message: "Server error" });
  }
};

module.exports = {
  GetUsers,
  InsertCategory,
  deleteCategory,
  updateCategory,
  InsertProduct,
  deleteProduct,
  updateProduct,
  ViewCategories,
  ViewProducts,
  getOrders,
  updateOrder,
  getDashboardStats,
  getOrderFeedbacks,
};
