import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";
import LoanCard from "../components/LoanCard";

function LenderDashboard() {
  const [loading, setLoading] = useState(true);
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    // Simulate data fetch
    setTimeout(() => {
      setLoans([
        { title: "Small Business Loan", amount: 200000, interest: 9, status: "Pending" },
        { title: "Auto Loan", amount: 300000, interest: 7, status: "Approved" },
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
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Lender Dashboard
          </h1>
          <p className="text-gray-600 mb-6">
            Welcome back, lender! Here’s your investment summary and active loan requests.
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Total Invested</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹ 2,00,000</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Active Borrowers</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">35</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Earnings</h2>
              <p className="text-2xl font-bold text-green-600 mt-2">₹ 25,000</p>
            </div>
          </div>

          {/* Loan List Section */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Loans</h2>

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

export default LenderDashboard;
