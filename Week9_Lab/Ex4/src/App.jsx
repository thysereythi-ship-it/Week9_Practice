import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router-dom";
import { useEffect } from "react";
import "./App.css"
import { staticProducts } from "./data";
import ProductList from "./ProductList";
import ProductDetail from "./ProductDetail";
import AdminDashboard from "./Admindashboard";



const ClientLayout = () => (
  <div>
    <nav className="p-4 bg-blue-600 text-white flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/admin">Admin</Link>
    </nav>
    <div className="p-4">
      <Outlet />
    </div>
  </div>
);

const AdminLayout = () => (
  <div>
    <nav className="p-4 bg-black text-white flex gap-4">
      <Link to="/admin">Dashboard</Link>
      <Link to="/">Back to Store</Link>
    </nav>
    <div className="p-4">
      <Outlet />
    </div>
  </div>
);


export default function App() {

  useEffect(() => {
    if (!localStorage.getItem("app_products")) {
      localStorage.setItem(
        "app_products",
        JSON.stringify(staticProducts)
      );
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<ClientLayout />}>
          <Route index element={<ProductList />} />
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}