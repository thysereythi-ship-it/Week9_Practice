import { useState } from "react";
import "./App.css";

export default function AdminDashboard() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("app_user")) || { name: "Admin" }
  );

  const handleUpdateName = () => {
    const updatedUser = {
      ...user,
      name: user.name === "Super_Admin" ? "Admin" : "Super_Admin",
    };

    setUser(updatedUser);
    localStorage.setItem("app_user", JSON.stringify(updatedUser));
  };

  return (
    <div className="p-5 bg-gray-800 text-white">
      <h2>Welcome, {user?.name}</h2>

      <button
        onClick={handleUpdateName}
        className="bg-yellow-500 p-2 text-black"
      >
        Upgrade Permissions
      </button>
    </div>
  );
}