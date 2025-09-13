async function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-js")) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.id = "razorpay-js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

async function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-js")) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.id = "razorpay-js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function Checkout() {
  const { user } = useAuth();
  const { items, total, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const lineItems = useMemo(
    () => items.map(p => ({ productId: p._id, name: p.name, price: p.price, quantity: p.quantity })),
    [items]
  );

  const canPay = items.length > 0 && total > 0;

  useEffect(() => {
    // could prefetch shipping addresses here
  }, []);

  const payNow = async () => {
    if (!canPay) return;

    setLoading(true);
    const ok = await loadRazorpayScript();
    if (!ok) { alert("Razorpay SDK failed to load."); setLoading(false); return; }

    try {
      // 1) Create backend order for amount (INR paise)
      const { data: order } = await api.post("/orders/create-order", {
        totalAmount: total, // backend multiplies by 100
        products: lineItems,
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "CricketHub",
        description: "Order payment",
        order_id: order.id,
        prefill: {
          name: user?.name || "CricketHub Customer",
          email: user?.email || "noemail@example.com",
        },
        handler: async function (response) {
          // 2) Verify on backend and mark paid
          try {
            await api.post("/orders/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              products: lineItems,
              totalAmount: total,
            });
            clear();
            navigate("/", { replace: true });
            alert("Payment successful! Thank you.");
          } catch (e) {
            console.error(e);
            alert("Payment captured but verification failed; support will contact you.");
          }
        },
        theme: { color: "#111827" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (e) {
      console.error(e);
      alert("Unable to start payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-[2fr_1fr] gap-6">
      <div className="bg-white border rounded p-4">
        <h1 className="text-xl font-bold mb-4">Checkout</h1>
        {!canPay ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="space-y-3">
            {lineItems.map((it) => (
              <div key={it.productId} className="flex justify-between">
                <span>{it.name} × {it.quantity}</span>
                <span>₹{it.price * it.quantity}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border rounded p-4 h-fit">
        <div className="flex justify-between mb-3">
          <span className="font-semibold">Total</span>
          <span className="font-bold">₹{total}</span>
        </div>
        <button
          disabled={!canPay || loading}
          onClick={payNow}
          className="w-full bg-black text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Starting payment…" : "Pay with Razorpay (UPI/Cards)"}
        </button>
      </div>
    </div>
  );
}
