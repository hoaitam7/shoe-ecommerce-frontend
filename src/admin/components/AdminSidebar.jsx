import React from "react";
import { Link, useLocation } from "react-router-dom"; // Import useLocation

const Icon = ({ path, className = "w-5 h-5 mr-3" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

const iconPaths = {
  Dashboard: "M3 12h18M3 6h18M3 18h18", // Menu
  Products:
    "M16 11V7a4 4 0 00-4-4H8a4 4 0 00-4 4v4m12 0v4a4 4 0 01-4 4H8a4 4 0 01-4-4v-4m12 0h-4m-4 0H4", // Box
  Orders: "M17 10l-4 4m0 0l-4-4m4 4v7M12 4v4m0 0H8m4 0h4m-4-4V4m0 4h4M4 16h16", // Shopping Bag
  Categories: "M12 4v16m8-8H4", // Tags
  Users:
    "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 7a4 4 0 100 8 4 4 0 000-8z", // Users
};

// Data cho các mục sidebar
const sidebarItems = [
  {
    name: "Dashboard",
    link: "/admin/dashboard",
    iconPath: iconPaths.Dashboard,
  },
  {
    name: "Quản lý Sản phẩm",
    link: "/admin/products",
    iconPath: iconPaths.Products,
  },
  {
    name: "Quản lý Đơn hàng",
    link: "/admin/orders",
    iconPath: iconPaths.Orders,
  },
  {
    name: "Quản lý Danh mục",
    link: "/admin/categories",
    iconPath: iconPaths.Categories,
  },
  {
    name: "Quản lý Người dùng",
    link: "/admin/users",
    iconPath: iconPaths.Users,
  },
];

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col shadow-2xl">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-serif tracking-widest text-center uppercase">
          <span className="text-gray-400">Admin</span>
          <span className="text-white font-bold ml-1">Panel</span>
        </h1>
      </div>

      <nav className="flex-grow pt-4">
        <ul className="space-y-2">
          {sidebarItems.map((item, index) => {
            const baseClasses =
              "flex items-center p-4 text-sm font-medium transition duration-150 ease-in-out rounded-lg mx-3";

            const isActive = location.pathname === item.link;

            const itemClasses = isActive
              ? "bg-white text-gray-900 shadow-md" // Màu trắng nổi bật khi đang active
              : "text-gray-300 hover:bg-gray-800 hover:text-white"; // Hover tối màu

            return (
              <li key={index}>
                <Link
                  to={item.link}
                  className={`${baseClasses} ${itemClasses}`}
                >
                  <Icon path={item.iconPath} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 text-center text-xs text-gray-500 border-t border-gray-700">
        © 2025 Quản Trị
      </div>
    </div>
  );
}
