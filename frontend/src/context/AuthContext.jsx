import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

// Create Auth Context
const AuthContext = createContext();

// Custom Hook
export const useAuth = () => useContext(AuthContext);

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Simulated Login
  const login = (email, password) => {
    // Just for demo — you can later connect this to your backend API
    if (email === "borrower@test.com") {
      setUser({ name: "Borrower", role: "borrower" });
      navigate("/dashboard/borrower");
    } else if (email === "lender@test.com") {
      setUser({ name: "Lender", role: "lender" });
      navigate("/dashboard/lender");
    } else if (email === "admin@test.com") {
      setUser({ name: "Admin", role: "admin" });
      navigate("/dashboard/admin");
    } else {
      alert("Invalid credentials. Try borrower@test.com, lender@test.com, or admin@test.com");
    }
  };

  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
