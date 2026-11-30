import express from "express";
import {
  createOrder,
  verifyPayment,
} from "../controller/paymentcontroller.js";
import middleware from "../middlewaree/usermiddleware.js";


const paymentrouter = express.Router();

paymentrouter.post("/create-order", middleware, createOrder);
paymentrouter.post("/verify-payment", middleware, verifyPayment);

export default paymentrouter;