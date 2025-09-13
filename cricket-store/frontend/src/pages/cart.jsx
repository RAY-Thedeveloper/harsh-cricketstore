import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { items, updateQty, remove, total } = useCart();

  if (!items.length) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p>Cart is empty. <Link to="/" className="underline">Continue shopping</Link></p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-[2fr_1fr] gap-6">
      <div className="bg-white border rounded">
        {items.map((p) => (
          <div key={p._id} className="p-3 border-b flex gap-4 items-center">
            <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">₹{p.price} x {p.quantity}</div>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  value={p.quantity}
                  onChange={(e) => updateQty(p._id, Math.max(1, parseInt(e.target.value || "1", 10)))}
                  className="w-20 border rounded px-2 py-1"
                />
                <button className="text-red-600" onClick={() => remove(p._id)}>Remove</button>
              </div>
            </div>
            <div className="font-bold">₹{p.price * p.quantity}</div>
          </div>
        ))}
      </div>
      <div className="bg-white border rounded p-4 h-fit">
        <div className="flex justify-between mb-3">
          <span className="font-semibold">Subtotal</span>
          <span className="font-bold">₹{total}</span>
        </div>
        <Link
          to="/checkout"
          className="block text-center bg-black text-white px-4 py-2 rounded"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
