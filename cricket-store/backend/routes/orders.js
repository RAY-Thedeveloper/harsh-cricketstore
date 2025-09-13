// backend/routes/orders.js
import express from "express";
import Razorpay from "razorpay";
import Order from "c:/Users/sunda/Downloads/sundaram/Workrelated/cricket-store/backend/models/order";

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

router.post("/create-order", async (req, res) => {
  const { totalAmount } = req.body;
  const options = {
    amount: totalAmount * 100, // amount in paise
    currency: "INR",
    receipt: `receipt_${Date.now()}`
  };
  const order = await razorpay.orders.create(options);
  res.json(order);
});

export default router;
