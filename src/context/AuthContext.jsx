/* eslint-disable react-refresh/only-export-components */
// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = "user"; // Key lưu trữ user trong localStorage

export const AuthProvider = ({ children }) => {
  // Lấy user từ localStorage khi ứng dụng tải lần đầu
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Lỗi khi đọc user từ localStorage:", error);
      return null;
    }
  });

  // Cập nhật localStorage mỗi khi state user thay đổi
  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  // Hàm Login: Lưu thông tin user và token (token không có trong ví dụ này)
  const login = (userData) => {
    setUser(userData);
  };

  // Hàm Logout: Xóa thông tin user
  const logout = () => {
    setUser(null);
    // Có thể gọi API xóa token/session ở đây
  };

  const value = {
    user,
    isAuthenticated: !!user, // Kiểm tra xem user có tồn tại không
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
