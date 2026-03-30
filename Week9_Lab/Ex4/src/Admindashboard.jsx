import { useState } from "react";

export default function AdminDashboard() {
  const [list, setList] = useState(
    JSON.parse(localStorage.getItem("app_products")) || []
  );

  const injectNewProduct = () => {
    const newItem = {
      id: Date.now(),
      name: "New Test Item",
      price: 99,
      description: "Added via Admin Test Button"
    };

    const updated = [...list, newItem];

    setList(updated);
    localStorage.setItem("app_products", JSON.stringify(updated));
  };

  return (
    <div className="p-4 bg-gray-800 text-white rounded">
      <h3>Admin Inventory Manager</h3>

      <button
        onClick={injectNewProduct}
        className="bg-green-500 p-2 mt-4 rounded"
      >
        + Inject Random Product
      </button>

      <p className="mt-2 text-sm text-gray-400">
        Items in DB: {list.length}
      </p>
    </div>
  );
}