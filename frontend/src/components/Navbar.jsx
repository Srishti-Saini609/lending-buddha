import React from "react";
import { LogOut, Bell } from "lucide-react"; // icons
import { useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Get current page name dynamically
  const getPageTitle = () => {
    if (location.pathname === "/") return "Home";
    if (location.pathname.includes("borrower")) return "Borrower Dashboard";
    if (location.pathname.includes("lender")) return "Lender Dashboard";
    if (location.pathname.includes("admin")) return "Admin Dashboard";
    return "Dashboard";
  };

  return (
    <nav className="bg-white shadow-sm flex justify-between items-center px-6 py-4 border-b border-gray-200">
      {/* Left: Page title */}
      <h1 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h1>

      {/* Right: Notification + User info */}
      <div className="flex items-center gap-6">
        {/* Notification icon */}
        <button className="text-gray-500 hover:text-indigo-600 transition">
          <Bell size={20} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="User Avatar"
            className="w-9 h-9 rounded-full border-2 border-indigo-500"
          />
          <div>
            <p className="text-sm font-medium text-gray-700">Srishti</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>

        {/* Logout button */}
        <button className="text-gray-500 hover:text-red-600 transition">
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
