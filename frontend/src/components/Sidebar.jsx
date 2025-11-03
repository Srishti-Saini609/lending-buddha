import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Users, Landmark, Shield } from "lucide-react"; // icons

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Borrower Dashboard", path: "/borrower", icon: <Users size={20} /> },
    { name: "Lender Dashboard", path: "/lender", icon: <Landmark size={20} /> },
    { name: "Admin Dashboard", path: "/admin", icon: <Shield size={20} /> },
  ];

  return (
    <div className="w-64 bg-indigo-700 text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-6">Lending Buddha</h2>

      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li key={item.name}>
            <Link
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-md transition duration-200 ${
                location.pathname === item.path
                  ? "bg-indigo-500"
                  : "hover:bg-indigo-600"
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
