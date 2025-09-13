import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden hover:shadow">
      <Link to={`/product/${p._id}`}>
        <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
        <div className="p-3">
          <h3 className="font-semibold line-clamp-1">{p.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>
          <div className="mt-2 font-bold">₹{p.price}</div>
        </div>
      </Link>
    </div>
  );
}
