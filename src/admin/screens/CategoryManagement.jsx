// src/admin/screens/CategoryManagement.jsx
import React, { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import api from "./../../service/api";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- Lấy danh sách ---
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Fetch categories failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // --- Thêm / Cập nhật danh mục ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name });
      } else {
        await api.post("/categories", { name });
      }
      setName("");
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // --- Sửa ---
  const handleEdit = (cat) => {
    setName(cat.name);
    setEditingId(cat.id);
  };

  // --- Xóa ---
  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa danh mục này?")) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // --- Hủy chỉnh sửa ---
  const handleCancel = () => {
    setEditingId(null);
    setName("");
  };

  return (
    <div className="p-8 bg-base-200 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-primary">📂 Quản lý danh mục</h1>

      {/* --- Form thêm/sửa --- */}
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-md p-6 border border-base-300"
      >
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="label">
              <span className="label-text font-medium">Tên danh mục</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên danh mục..."
              className="input input-bordered w-full"
              required
            />
          </div>

          <div className="flex gap-2">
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
        </div>
      </form>

      {/* --- Danh sách danh mục --- */}
      <div className="card bg-base-100 shadow-md border border-base-300 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-neutral">
            Danh sách danh mục
          </h2>
          <span className="text-sm text-gray-500">
            Tổng: {categories.length} danh mục
          </span>
        </div>

        {loading ? (
          <div className="text-center py-6">
            <span className="loading loading-spinner loading-md text-primary"></span>
            <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
          </div>
        ) : categories.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Chưa có danh mục nào.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Tên danh mục</th>
                  <th className="text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, index) => (
                  <tr key={cat.id}>
                    <td>{index + 1}</td>
                    <td className="font-medium">{cat.name}</td>
                    <td className="text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="btn btn-sm btn-outline btn-info flex items-center gap-1"
                        >
                          <Pencil size={16} /> Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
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
