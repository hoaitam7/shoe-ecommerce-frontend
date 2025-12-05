import React, { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import api from "./../../service/api";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // danh mục
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock_quantity: "",
    description: "",
    categoryId: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- Lấy danh sách sản phẩm ---
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");
      setProducts(res.data);
      console.log(res.data);
    } catch (err) {
      console.error("Fetch products failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- Lấy danh mục ---
  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Fetch categories failed:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // --- Thêm / Cập nhật ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Tạo payload với ảnh mặc định
      const payload = {
        ...form,
        img: "giay-basic-mac-dinh.jpg", // ảnh mặc định
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }

      // Reset form
      setForm({
        name: "",
        price: "",
        stock_quantity: "",
        description: "",
        categoryId: "",
      });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error("Save product failed:", err);
    }
  };

  // --- Sửa ---
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      stock_quantity: product.stock_quantity,
      description: product.description,
      categoryId: product.categoryId,
    });
    setEditingId(product.id);
  };

  // --- Xóa ---
  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa sản phẩm này?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // --- Hủy chỉnh sửa ---
  const handleCancel = () => {
    setEditingId(null);
    setForm({
      name: "",
      price: "",
      stock_quantity: "",
      description: "",
      categoryId: "",
    });
  };

  return (
    <div className="p-8 bg-base-200 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-primary">📦 Quản lý sản phẩm</h1>

      {/* --- Form thêm/sửa --- */}
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-md p-6 border border-base-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Name */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Tên sản phẩm</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nhập tên sản phẩm..."
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Giá (USD)</span>
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Nhập giá..."
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Stock */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Số lượng kho</span>
            </label>
            <input
              type="number"
              value={form.stock_quantity}
              onChange={(e) =>
                setForm({ ...form, stock_quantity: e.target.value })
              }
              placeholder="Nhập số lượng..."
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="label">
              <span className="label-text font-medium">Mô tả</span>
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Nhập mô tả..."
              className="textarea textarea-bordered w-full"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="label">
              <span className="label-text font-medium">Danh mục</span>
            </label>
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="select select-bordered w-full"
              required
            >
              <option value="">-- Chọn danh mục --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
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

      {/* --- Danh sách sản phẩm --- */}
      <div className="card bg-base-100 shadow-md border border-base-300 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-neutral">
            Danh sách sản phẩm
          </h2>
          <span className="text-sm text-gray-500">
            Tổng: {products.length} sản phẩm
          </span>
        </div>

        {loading ? (
          <div className="text-center py-6">
            <span className="loading loading-spinner loading-md text-primary"></span>
            <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
          </div>
        ) : products.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Chưa có sản phẩm nào.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Tên</th>
                  <th>Giá (USD)</th>
                  <th>Số lượng kho</th>
                  <th>Mô tả</th>
                  <th>Danh mục</th>
                  <th className="text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, index) => (
                  <tr key={p.id}>
                    <td>{index + 1}</td>
                    <td className="font-medium">{p.name}</td>
                    <td>{p.price}</td>
                    <td>{p.stock_quantity}</td>
                    <td>{p.description}</td>
                    <td>{p.categoryId}</td>
                    <td className="text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(p)}
                          className="btn btn-sm btn-outline btn-info flex items-center gap-1"
                        >
                          <Pencil size={16} /> Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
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
