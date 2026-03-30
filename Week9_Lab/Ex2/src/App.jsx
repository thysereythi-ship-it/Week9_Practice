import { useState } from "react";
import "./App.css"
export default function ClientShop() {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("app_products")) || []
  );

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      name: "Headphones",
      price: 120,
    };

  
    const newList = [...products, newItem];

    setProducts(newList);
    localStorage.setItem("app_products", JSON.stringify(newList));
  };

  return (
    <div className="p-5 bg-blue-50">
      <button
        onClick={addNewItem}
        className="bg-green-600 text-white p-2"
      >
        + Suggest New Product
      </button>

     
      <ul className="mt-4">
        {products.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}