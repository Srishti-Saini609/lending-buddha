import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import LoanCard from "../components/LoanCard";

function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    // Simulate data fetch
    setTimeout(() => {
      setLoans([
        { title: "Startup Loan - Rahul Sharma", amount: 500000, interest: 9, status: "Approved" },
        { title: "Education Loan - Priya Patel", amount: 150000, interest: 8, status: "Pending" },
        { title: "Personal Loan - Aman Verma", amount: 100000, interest: 10, status: "Rejected" },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-8">
          {/* Header */}
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mb-6">
            Welcome, Admin! Monitor the platform’s activity, users, and loans below.
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Total Loans</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹ 12,50,000</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Active Users</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">480</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Platform Earnings</h2>
              <p className="text-2xl font-bold text-green-600 mt-2">₹ 1,20,000</p>
            </div>
          </div>

          {/* Loan Overview Section */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">All Loan Applications</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loans.map((loan, index) => (
              <LoanCard key={index} loan={loan} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
