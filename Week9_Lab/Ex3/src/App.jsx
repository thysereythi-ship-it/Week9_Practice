import { BrowserRouter, Routes, Route, Outlet, Link, useParams } from "react-router-dom";
import "./App.css"

const ClientLayout = () => (
  <div className="bg-blue-50 min-h-screen">
    <nav className="p-4 bg-blue-600 text-white flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/admin">Admin Panel</Link>
    </nav>
    <div className="p-8">
      <Outlet />
    </div>
  </div>
);

const AdminLayout = () => (
  <div className="flex min-h-screen bg-gray-900 text-white">
    <aside className="w-64 p-6 bg-black flex flex-col gap-4">
      <Link to="/admin">Dashboard</Link>
      <Link to="/">Back to Store</Link>
    </aside>
    <div className="p-8 flex-1">
      <Outlet />
    </div>
  </div>
);

const ClientShop = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Shop Page</h1>
      <ul className="space-y-2">
        <li>
          <Link to="/product/1" className="text-blue-500">Product 1</Link>
        </li>
        <li>
          <Link to="/product/2" className="text-blue-500">Product 2</Link>
        </li>
      </ul>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div>
      <h1 className="text-2xl font-bold">Product Detail</h1>
      <p className="mt-2">Product ID: {id}</p>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p>Manage products here.</p>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<ClientShop />} />
          
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>

  
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}