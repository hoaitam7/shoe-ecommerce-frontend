// src/components/ProtectedRoute.jsx (PHIÊN BẢN CẬP NHẬT)
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// Tạm thời mô phỏng hook useAuth cho mục đích minh họa
const useAuth = () => {
  // Logic thực tế sẽ kiểm tra token trong localStorage hoặc state
  // Đảm bảo user object có thuộc tính 'role'
  const user = JSON.parse(localStorage.getItem("user"));

  // Trả về user và role (nếu có)
  return {
    user: user,
    userRole: user ? user.role : null, // Lấy role
    isLoading: false,
  };
};

// Thêm prop requiredRole
export default function ProtectedRoute({ requiredRole }) {
  const { user, userRole, isLoading } = useAuth();

  // 1. Đợi tải trạng thái user
  if (isLoading) {
    return <div className="text-center py-20">Đang tải...</div>;
  }

  // 2. Kiểm tra ĐĂNG NHẬP (Authentication)
  if (!user) {
    // Nếu chưa đăng nhập, chuyển hướng về trang Login
    return <Navigate to="/login" replace />;
  }

  // 3. Kiểm tra QUYỀN (Authorization)
  // Nếu có yêu cầu về quyền (requiredRole được truyền vào)
  if (requiredRole && userRole !== requiredRole) {
    // Đã đăng nhập nhưng role không khớp
    console.error(
      `Truy cập bị từ chối. Cần quyền: ${requiredRole}, Quyền hiện tại: ${userRole}`
    );

    // Logic điều hướng dựa trên role hiện tại:
    if (userRole === "admin") {
      // Admin cố truy cập trang User: Chuyển về Dashboard Admin
      return <Navigate to="/admin" replace />;
    } else {
      // Customer cố truy cập trang Admin: Chuyển về trang chủ User
      return <Navigate to="/" replace />;
    }
  }

  // 4. Đủ điều kiện: render route con
  return <Outlet />;
}
