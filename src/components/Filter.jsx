import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../service/api";

export default function Filter() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Lỗi khi tải danh mục:", err);
      }
    };
    fetchCategories();
  }, []);

  // ✅ Khi URL thay đổi (reload, back, forward), đồng bộ lại input
  useEffect(() => {
    setSelectedCategory(searchParams.get("categoryId") || "");
    setMinPrice(searchParams.get("minPrice") || "");
    setMaxPrice(searchParams.get("maxPrice") || "");
  }, [searchParams]);

  const handleApply = () => {
    const filters = {};
    if (selectedCategory) filters.categoryId = selectedCategory;
    if (minPrice) filters.minPrice = minPrice;
    if (maxPrice) filters.maxPrice = maxPrice;
    setSearchParams(filters); // ✅ chỉ cập nhật URL
  };

  const handleClear = () => {
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSearchParams({}); // ✅ xóa toàn bộ filter khỏi URL
  };

  return (
    <div className="flex flex-wrap items-end justify-center gap-3 mb-6 mt-2">
      <div className="form-control w-40">
        <label className="label">
          <span className="label-text text-sm">Danh mục</span>
        </label>
        <select
          className="select select-bordered select-sm"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="" disabled>
            Tất cả
          </option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-control w-28">
        <label className="label">
          <span className="label-text text-sm">Giá từ</span>
        </label>
        <input
          type="number"
          className="input input-bordered input-sm"
          value={minPrice}
          placeholder="0"
          onChange={(e) => setMinPrice(e.target.value)}
        />
      </div>
      <div className="form-control w-28">
        <label className="label">
          <span className="label-text text-sm">Đến</span>
        </label>
        <input
          type="number"
          className="input input-bordered input-sm"
          value={maxPrice}
          placeholder="100000"
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <button className="btn btn-primary btn-sm mt-4" onClick={handleApply}>
        Lọc
      </button>
      <button className="btn btn-outline btn-sm mt-4" onClick={handleClear}>
        Xóa
      </button>
    </div>
  );
}
