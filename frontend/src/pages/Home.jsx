import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-200">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">Welcome to Lending Buddha</h1>
      <div className="space-x-4">
        <Link to="/login" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          Login
        </Link>
        <Link to="/register" className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
          Register
        </Link>
      </div>
    </div>
  );
}

export default Home;
