// backend/models/Order.js
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  products: [{ productId: String, quantity: Number }],
  totalAmount: Number,
  paymentStatus: { type: String, default: "pending" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
