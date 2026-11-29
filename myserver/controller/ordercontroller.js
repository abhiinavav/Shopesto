
import { randomBytes } from "crypto";
import Order from "../models/ordermodel.js";
import Cart from "../models/cartmodel.js";
import Product from "../models/productmodel.js";

const createOrder = async (req, res, paymentMethod) => {
    const deductedProducts = [];

    try {
        // 1. Only customers can place orders
        if (req.accountType !== "user") {
            return res.status(403).json({
                success: false,
                message: "Only customers can place orders.",
            });
        }

        // 2. Check demo payment result
        if (
            paymentMethod !== "COD" &&
            req.body.simulateResult !== "success"
        ) {
            return res.status(402).json({
                success: false,
                paymentFailed: true,
                message: "Demo payment failed. No order was created.",
            });
        }

        // 3. Get customer's cart
        const userId = req.user._id;
        const cart = await Cart.findOne({ user: userId });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty.",
            });
        }

        // 4. Validate shipping address
        const shippingAddress =
            req.body.shippingAddress || req.user.address;

        const requiredFields = [
            "fullname",
            "phone",
            "street",
            "city",
            "state",
            "pincode",
        ];

        const missingAddress = requiredFields.some(
            (field) => !shippingAddress?.[field]?.toString().trim()
        );

        if (missingAddress) {
            return res.status(400).json({
                success: false,
                message: "Please provide a complete shipping address.",
            });
        }

        // 5. Combine duplicate products
        const quantityMap = new Map();

        for (const item of cart.items) {
            const productId = item.product.toString();

            quantityMap.set(
                productId,
                (quantityMap.get(productId) || 0) + item.quantity
            );
        }

        // 6. Fetch products from database
        const productIds = [...quantityMap.keys()];

        const products = await Product.find({
            _id: { $in: productIds },
        });

        const productMap = new Map(
            products.map((product) => [
                product._id.toString(),
                product,
            ])
        );

        const orderItems = [];
        let subtotal = 0;

        // 7. Validate stock and calculate prices
        for (const [productId, quantity] of quantityMap) {
            const product = productMap.get(productId);

            if (!product || !product.isActive) {
                return res.status(400).json({
                    success: false,
                    message: "One or more products are unavailable.",
                });
            }

            if (product.stock < quantity) {
                return res.status(400).json({
                    success: false,
                    message: `${product.productName} has only ${product.stock} items available.`,
                });
            }

            const unitPrice =
                product.discountprice > 0 &&
                product.discountprice < product.price
                    ? product.discountprice
                    : product.price;

            const lineTotal = unitPrice * quantity;

            subtotal += lineTotal;

            orderItems.push({
                product: product._id,
                productName: product.productName,
                image: product.images?.[0] || "",
                quantity,
                unitPrice,
                lineTotal,
            });
        }

        // 8. Calculate shipping and total
        const shippingCharge = Math.round(subtotal * 0.02);
        const tax = 0;
        const totalAmount = subtotal + shippingCharge + tax;

        // 9. Deduct stock
        for (const item of orderItems) {
            const result = await Product.updateOne(
                {
                    _id: item.product,
                    stock: { $gte: item.quantity },
                    isActive: true,
                },
                {
                    $inc: { stock: -item.quantity },
                }
            );

            if (result.modifiedCount !== 1) {
                const error = new Error(
                    `${item.productName} is no longer available.`
                );

                error.statusCode = 409;
                throw error;
            }

            deductedProducts.push({
                productId: item.product,
                quantity: item.quantity,
            });
        }

        // 10. Create order
        const isOnlinePayment = paymentMethod !== "COD";

        const order = await Order.create({
            orderNumber: `ORD-${Date.now()}-${randomBytes(3)
                .toString("hex")
                .toUpperCase()}`,

            user: userId,
            items: orderItems,

            shippingAddress: {
                fullname: shippingAddress.fullname,
                phone: shippingAddress.phone,
                street: shippingAddress.street,
                city: shippingAddress.city,
                state: shippingAddress.state,
                pincode: shippingAddress.pincode,
                country: shippingAddress.country || "India",
            },

            subtotal,
            shippingCharge,
            tax,
            totalAmount,

            paymentMethod,

            paymentStatus: isOnlinePayment
                ? "Paid"
                : "Pending",

            orderStatus: isOnlinePayment
                ? "Confirmed"
                : "Pending",

            paymentGateway: isOnlinePayment
                ? "Shopestoo Demo Payment"
                : null,

            paymentReference: isOnlinePayment
                ? `MOCK-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`
                : null,
        });

        // 11. Clear cart only after successful order creation
        try {
            await Cart.updateOne(
                { _id: cart._id },
                {
                    $set: {
                        items: [],
                        totalPrice: 0,
                    },
                }
            );
        } catch (cartError) {
            console.error("Cart clearing failed:", cartError);
        }

        return res.status(201).json({
            success: true,
            message: isOnlinePayment
                ? "Demo payment successful and order confirmed!"
                : "Order placed successfully!",
            order,
        });

    } catch (error) {
        console.error("Checkout error:", error);

        // Restore stock if order creation fails
        for (const item of deductedProducts) {
            try {
                await Product.updateOne(
                    { _id: item.productId },
                    {
                        $inc: { stock: item.quantity },
                    }
                );
            } catch (rollbackError) {
                console.error("Stock rollback failed:", rollbackError);
            }
        }

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Unable to place your order.",
        });
    }
};

// COD checkout
export const placeCodOrder = (req, res) => {
    return createOrder(req, res, "COD");
};

// Dummy UPI / Card checkout
export const placeMockPaymentOrder = (req, res) => {
    const { paymentMethod } = req.body;

    if (!["CARD", "UPI"].includes(paymentMethod)) {
        return res.status(400).json({
            success: false,
            message: "Choose CARD or UPI payment.",
        });
    }

    return createOrder(req, res, paymentMethod);
};


// Get logged-in user's orders
export const getMyOrders = async (req, res) => {
    try {
        if (req.accountType !== "user") {
            return res.status(403).json({
                success: false,
                message: "Only customers can view their orders.",
            });
        }

        const orders = await Order.find({
            user: req.user._id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });

    } catch (error) {
        console.error("Get orders error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch your orders.",
        });
    }
};