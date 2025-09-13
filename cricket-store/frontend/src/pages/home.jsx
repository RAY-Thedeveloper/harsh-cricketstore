import { useEffect, useState } from "react";
import { api } from "../services/api.js";
import ProductCard from "c:/Users/sunda/Downloads/sundaram/Workrelated/cricket-store/frontend/src/components/productcard.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Loading products…</div>;

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Cricket Store</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p._id} p={p} />)}
      </div>
    </>
  );
}
