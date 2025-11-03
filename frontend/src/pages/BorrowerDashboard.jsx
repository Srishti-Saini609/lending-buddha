import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LoanCard from "../components/LoanCard";

function BorrowerDashboard() {
  const loans = [
    { title: "Education Loan", amount: 150000, interest: 8.5, status: "Approved" },
    { title: "Home Loan", amount: 500000, interest: 7.2, status: "Pending" },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        {/* Navbar */}
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Borrower Dashboard
          </h1>
          <p className="text-gray-600 mb-6">
            Welcome back, borrower! Here’s an overview of your active loans and account summary.
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Active Loans</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹ 45,000</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Pending Repayments</h2>
              <p className="text-2xl font-bold text-indigo-600 mt-2">₹ 10,000</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-700">Credit Score</h2>
              <p className="text-2xl font-bold text-green-600 mt-2">780</p>
            </div>
          </div>

          {/* Loan Cards Section */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">My Loans</h2>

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

export default BorrowerDashboard;
