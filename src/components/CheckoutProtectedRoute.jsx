// src/components/CheckoutProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const useAuth = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return { user };
};

export default function CheckoutProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    // Chưa login → redirect login
    return <Navigate to="/login" replace />;
  }

  // Đã login → cho phép vào checkout, bất kể role
  return children;
}
