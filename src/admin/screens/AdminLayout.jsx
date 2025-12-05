// src/admin/AdminLayout.jsx
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

export default function AdminLayout() {
  return (
    <div className="flex">
      {/* Sidebar cố định bên trái */}
      <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white">
        <AdminSidebar />
      </aside>

      {/* Phần nội dung chính */}
      <main className="ml-64 flex-1 min-h-screen bg-gray-50">
        <AdminHeader />
        <div className="p-5 overflow-y-auto h-[calc(100vh-64px)]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
