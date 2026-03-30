import { Link } from "react-router-dom";

export default function ProductList() {
  const products = JSON.parse(localStorage.getItem("app_products")) || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product List</h1>

      {products.map((p) => (
        <div key={p.id} className="mb-3">
          <Link to={`/product/${p.id}`} className="text-blue-500">
            {p.name} - ${p.price}
          </Link>
        </div>
      ))}
    </div>
  );
}