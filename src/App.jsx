import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import Layout from "./Layout";
import AdminLayout from "./admin/screens/AdminLayout";

// Public Pages
import LoginPage from "./screens/LoginPage";
import RegisterPage from "./screens/RegisterPage";

// Customer Pages
import HomePage from "./screens/HomePage";
import ProductPage from "./screens/ProductPage";
import ProductDetailPage from "./screens/ProductDetailPage";
import CartPage from "./screens/CartPage";
import CheckoutPage from "./screens/CheckoutPage";
import ContactPage from "./screens/ContactPage";
import AboutPage from "./screens/AboutPage";

// Admin Pages
import Dashboard from "./admin/screens/Dashboard";
import ProductManagement from "./admin/screens/ProductManagement";
import OrderManagement from "./admin/screens/OrderManagement";
import UserManagement from "./admin/screens/UserManagement";
import CategoryManagement from "./admin/screens/CategoryManagement";

// Protected Route Component
import ProtectedRoute from "./components/ProtectedRoute";
import CheckoutProtectedRoute from "./components/CheckoutProtectedRoute";

//
import { Toaster } from "react-hot-toast";
import Profile from "./screens/Profile";

export default function App() {
  return (
    <>
      <Routes>
        {/* 1. PUBLIC ROUTES */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 2. CUSTOMER PAGES*/}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="profile" element={<Profile />} />
          <Route
            path="checkout"
            element={
              <CheckoutProtectedRoute>
                <CheckoutPage />
              </CheckoutProtectedRoute>
            }
          />
        </Route>

        {/* 3. ADMIN PROTECTED ROUTES */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="categories" element={<CategoryManagement />} />
          </Route>
        </Route>

        {/* Optional 404 */}
        {/* <Route path="*" element={<NotFoundPage />} /> */}
      </Routes>
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
}
