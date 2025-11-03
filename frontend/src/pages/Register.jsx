import React from "react";

function Register() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-2xl font-semibold mb-4">Create Your Account</h1>
      <form className="w-80 bg-white p-6 rounded-lg shadow-md">
        <input type="text" placeholder="Full Name" className="w-full border px-3 py-2 mb-3 rounded-md" />
        <input type="email" placeholder="Email" className="w-full border px-3 py-2 mb-3 rounded-md" />
        <input type="password" placeholder="Password" className="w-full border px-3 py-2 mb-3 rounded-md" />
        <button className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
