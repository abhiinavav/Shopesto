
import mongoose from "mongoose"

import Product from "../models/productmodel.js"
import User from "../models/usermodel.js"
import Admin from "../models/adminmodel.js"
import Order from "../models/ordermodel.js"



const LOW_STOCK_LIMIT = 29
const DAY = 24 * 60 * 60 * 1000

// Users have no createdAt field, but every MongoDB _id contains its creation time.
// This builds the smallest possible _id for a given date so we can count by date.
const idFromDate = (date) =>
    mongoose.Types.ObjectId.createFromTime(Math.floor(date.getTime() / 1000))

const validOrderFilter = {
    orderStatus: { $ne: "Cancelled" },
    paymentStatus: { $nin: ["Failed", "Refunded"] },
};

export const getdashboard = async (req, res) => {
    try {
        const now = Date.now();

        const last30 = idFromDate(new Date(now - 30 * DAY));
        const prev30 = idFromDate(new Date(now - 60 * DAY));

        // Last 7 days for sales and customer activity
        const sevenDaysAgo = new Date(now - 7 * DAY);

        const [
            totalProducts,
            totalCustomers,
            totalAdmins,
            stockAgg,
            lowStockProducts,
            featuredProducts,
            newCustomers,
            previousNewCustomers,
            recentProducts,
            topRatedProducts,

            // Order statistics
            orderStats,
            customerOrderStats,
            salesSummary,
            topSellingProducts,
            recentOrders,
            weeklyCustomerGroups,
        ] = await Promise.all([

            // EXISTING PRODUCT STATISTICS
            Product.countDocuments(),
            User.countDocuments(),
            Admin.countDocuments(),

            Product.aggregate([
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$stock" }
                    }
                }
            ]),

            Product.countDocuments({
                stock: { $lte: LOW_STOCK_LIMIT }
            }),

            Product.countDocuments({ isFeatured: true }),

            User.countDocuments({
                _id: { $gte: last30 }
            }),

            User.countDocuments({
                _id: { $gte: prev30, $lt: last30 }
            }),

            Product.find()
                .sort({ createdAt: -1 })
                .limit(8),

            Product.find({ ratings: { $gt: 0 } })
                .sort({ ratings: -1 })
                .limit(5),

            // TOTAL REVENUE AND ORDERS
            Order.aggregate([
                { $match: validOrderFilter },
                {
                    $group: {
                        _id: null,
                        totalRevenue: { $sum: "$totalAmount" },
                        totalOrders: { $sum: 1 }
                    }
                }
            ]),

            // ORDERS PER CUSTOMER
            Order.aggregate([
                { $match: validOrderFilter },
                {
                    $group: {
                        _id: "$user",
                        orderCount: { $sum: 1 }
                    }
                }
            ]),

            // DAILY SALES FOR THE LAST 7 DAYS
            Order.aggregate([
                {
                    $match: {
                        ...validOrderFilter,
                        createdAt: { $gte: sevenDaysAgo }
                    }
                },
                {
                    $group: {
                        _id: {
                            $dateToString: {
                                format: "%Y-%m-%d",
                                date: "$createdAt"
                            }
                        },
                        revenue: { $sum: "$totalAmount" },
                        orders: { $sum: 1 }
                    }
                },
                { $sort: { _id: 1 } }
            ]),

            // MOST SELLING PRODUCTS
            Order.aggregate([
                { $match: validOrderFilter },
                { $unwind: "$items" },
                {
                    $group: {
                        _id: "$items.product",
                        productName: { $first: "$items.productName" },
                        image: { $first: "$items.image" },
                        totalQuantity: { $sum: "$items.quantity" },
                        totalRevenue: { $sum: "$items.lineTotal" }
                    }
                },
                { $sort: { totalQuantity: -1 } },
                { $limit: 5 }
            ]),

            // LATEST 5 ORDERS
            Order.find(validOrderFilter)
                .populate("user", "name email")
                .sort({ createdAt: -1 })
                .limit(5)
                .lean(),

            // TOP CUSTOMERS IN THE LAST 7 DAYS
            Order.aggregate([
                {
                    $match: {
                        ...validOrderFilter,
                        createdAt: { $gte: sevenDaysAgo }
                    }
                },
                {
                    $group: {
                        _id: "$user",
                        totalOrders: { $sum: 1 },
                        totalSpent: { $sum: "$totalAmount" }
                    }
                },
                { $sort: { totalOrders: -1 } },
                { $limit: 5 }
            ]),
        ]);

        // Calculate revenue and order count
        const totalRevenue = orderStats[0]?.totalRevenue || 0;
        const totalOrders = orderStats[0]?.totalOrders || 0;

        // Average Order Value
        const averageOrderValue =
            totalOrders > 0 ? totalRevenue / totalOrders : 0;

        // Repeat Purchase Rate
        const customersWhoOrdered = customerOrderStats.length;

        const repeatCustomers = customerOrderStats.filter(
            (customer) => customer.orderCount > 1
        ).length;

        const repeatPurchaseRate =
            customersWhoOrdered > 0
                ? (repeatCustomers / customersWhoOrdered) * 100
                : 0;

        // Fill missing days with zero sales
        const salesMap = new Map(
            salesSummary.map((day) => [
                day._id,
                {
                    revenue: day.revenue,
                    orders: day.orders
                }
            ])
        );

        const dailySales = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(now - i * DAY);
            const dateKey = date.toISOString().slice(0, 10);

            dailySales.push({
                date: dateKey,
                revenue: salesMap.get(dateKey)?.revenue || 0,
                orders: salesMap.get(dateKey)?.orders || 0
            });
        }

        // Get customer information for weekly top customers
        const weeklyCustomerIds = weeklyCustomerGroups.map(
            (customer) => customer._id
        );

        const weeklyCustomerUsers = await User.find({
            _id: { $in: weeklyCustomerIds }
        })
            .select("name email")
            .lean();

        const userMap = new Map(
            weeklyCustomerUsers.map((customer) => [
                customer._id.toString(),
                customer
            ])
        );

        const weeklyTopCustomers = weeklyCustomerGroups.map((customer) => ({
            ...customer,
            user: userMap.get(customer._id.toString()) || null
        }));

        // FINAL RESPONSE
        return res.status(200).json({
            success: true,

            stats: {
                totalProducts,
                totalCustomers,
                totalAdmins,
                totalStock: stockAgg[0]?.total || 0,
                lowStockProducts,
                featuredProducts,
                newCustomers,
                previousNewCustomers,

                totalRevenue,
                totalOrders,
                averageOrderValue,
                repeatPurchaseRate,
                repeatCustomers,
                customersWhoOrdered,
            },

            recentProducts,
            topRatedProducts,
            recentOrders,
            topSellingProducts,
            weeklyTopCustomers,
            salesSummary: dailySales,
        });

    } catch (error) {
        console.error("Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Dashboard Error",
            error: error.message
        });
    }
};

