import express from "express";

import {
  getMyOrders,
  placeCodOrder,
  placeMockPaymentOrder,
} from "../controller/ordercontroller.js";

import middleware from "../middlewaree/usermiddleware.js";

const orderrouter = express.Router();

// Cash on Delivery
orderrouter.post("/placeorder", middleware, placeCodOrder);

// Dummy UPI / Card payment
orderrouter.post("/mock-payment", middleware, placeMockPaymentOrder);

orderrouter.get("/user-orders", middleware, getMyOrders);

export default orderrouter;
