// backend/routes/admin.js
import express from "express";
import Order from "c:/Users/sunda/Downloads/sundaram/Workrelated/cricket-store/backend/models/order";

const router = express.Router();

router.get("/stats", async (req, res) => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const todayOrders = await Order.find({ createdAt: { $gte: today.setHours(0,0,0), $lt: today.setHours(23,59,59) } });
  const yesterdayOrders = await Order.find({ createdAt: { $gte: yesterday.setHours(0,0,0), $lt: yesterday.setHours(23,59,59) } });
  const monthOrders = await Order.find({ createdAt: { $gte: new Date(today.getFullYear(), today.getMonth(), 1) } });

  res.json({
    today: { count: todayOrders.length, revenue: sum(todayOrders) },
    yesterday: { count: yesterdayOrders.length, revenue: sum(yesterdayOrders) },
    month: { count: monthOrders.length, revenue: sum(monthOrders) }
  });
});

function sum(orders) {
  return orders.reduce((acc, o) => acc + o.totalAmount, 0);
}

export default router;
