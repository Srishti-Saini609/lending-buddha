import React from "react";

const LoanCard = ({ loan }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold text-indigo-700">
          {loan.title || "Personal Loan"}
        </h2>
        <span
          className={`text-sm px-2 py-1 rounded-full ${
            loan.status === "Approved"
              ? "bg-green-100 text-green-700"
              : loan.status === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {loan.status || "Pending"}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-2">
        Amount: ₹{loan.amount?.toLocaleString() || "0"}
      </p>

      <p className="text-gray-600 text-sm mb-4">
        Interest: {loan.interest || "10"}%
      </p>

      <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
        View Details
      </button>
    </div>
  );
};

export default LoanCard;
