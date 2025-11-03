import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar Section */}
      <Sidebar />

      {/* Main Dashboard Section */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        {/* Navbar Section */}
        <Navbar />

        {/* Dashboard Content */}
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-600">
            Welcome back! Here's your account summary and recent activity.
          </p>

          {/* Cards Section */}
          <div className="grid grid-cols-3 gap-6 mt-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Total Loans</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹ 1,25,000</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Active Borrowers</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">15</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Pending Approvals</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">3</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
