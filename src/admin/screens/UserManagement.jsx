import React, { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import api from "./../../service/api";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "", // dùng khi thêm mới
    role: "CUSTOMER", // dùng khi cập nhật
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- Lấy danh sách ---
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch users failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- Thêm / Cập nhật ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // PUT /users/{id}
        const payload = {
          name: form.name,
          email: form.email,
          role: form.role,
        };
        await api.put(`/users/${editingId}`, payload);
      } else {
        // POST /users
        const payload = {
          name: form.name,
          email: form.email,
          password: form.password,
        };
        await api.post("/users", payload);
      }
      setForm({ name: "", email: "", password: "", role: "CUSTOMER" });
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // --- Sửa ---
  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "", // không hiện password cũ
    });
    setEditingId(user.id);
  };

  // --- Xóa ---
  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa người dùng này?")) return;
    try {
      await api.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // --- Hủy chỉnh sửa ---
  const handleCancel = () => {
    setEditingId(null);
    setForm({ name: "", email: "", password: "", role: "CUSTOMER" });
  };

  return (
    <div className="p-8 bg-base-200 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-primary">👤 Quản lý người dùng</h1>

      {/* --- Form thêm/sửa --- */}
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-md p-6 border border-base-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Họ và tên */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Họ và tên</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nhập họ tên..."
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Email</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Nhập email..."
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Nếu đang thêm mới → nhập mật khẩu, nếu đang sửa → chọn role */}
          {editingId ? (
            <div>
              <label className="label">
                <span className="label-text font-medium">Vai trò</span>
              </label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="CUSTOMER">CUSTOMER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
          ) : (
            <div>
              <label className="label">
                <span className="label-text font-medium">Mật khẩu</span>
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Nhập mật khẩu..."
                className="input input-bordered w-full"
                required
              />
            </div>
          )}
        </div>

        {/* Nút thao tác */}
        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className={`btn ${
              editingId ? "btn-success" : "btn-primary"
            } flex items-center gap-2`}
          >
            <Plus size={18} />
            {editingId ? "Cập nhật" : "Thêm mới"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-ghost border border-base-300 text-gray-600 flex items-center gap-2 hover:bg-base-200"
            >
              <X size={18} />
              Hủy
            </button>
          )}
        </div>
      </form>

      {/* --- Danh sách người dùng --- */}
      <div className="card bg-base-100 shadow-md border border-base-300 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-neutral">
            Danh sách người dùng
          </h2>
          <span className="text-sm text-gray-500">
            Tổng: {users.length} người dùng
          </span>
        </div>

        {loading ? (
          <div className="text-center py-6">
            <span className="loading loading-spinner loading-md text-primary"></span>
            <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
          </div>
        ) : users.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Chưa có người dùng nào.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th className="text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, index) => (
                  <tr key={u.id}>
                    <td>{index + 1}</td>
                    <td className="font-medium">{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          u.role === "ADMIN" ? "badge-primary" : "badge-ghost"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(u)}
                          className="btn btn-sm btn-outline btn-info flex items-center gap-1"
                        >
                          <Pencil size={16} /> Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="btn btn-sm btn-outline btn-error flex items-center gap-1"
                        >
                          <Trash2 size={16} /> Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
