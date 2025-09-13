import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";

export default function Product() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const { add } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setP(data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [id]);

  if (!p) return <div>Loading…</div>;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={p.image} alt={p.name} className="w-full h-96 object-cover bg-white border rounded" />
      <div>
        <h1 className="text-2xl font-bold">{p.name}</h1>
        <div className="mt-2 text-gray-600">{p.description}</div>
        <div className="mt-4 text-2xl font-bold">₹{p.price}</div>
        <div className="mt-4 flex items-center gap-3">
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value || "1", 10)))}
            className="w-20 border rounded px-2 py-1"
          />
          <button
            className="bg-black text-white px-4 py-2 rounded"
            onClick={() => add(p, qty)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
