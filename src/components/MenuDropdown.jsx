// src/components/MenuDropdown.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "./../service/api";
export default function MenuDropdown() {
  // 1. Khởi tạo State để lưu trữ danh sách danh mục
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const apiUrl = "/categories";

        const response = await api.get(apiUrl);

        setCategories(response.data);
        setLoading(false);
      } catch (err) {
        setError("Không thể tải danh mục.");
        setLoading(false);
        console.error("Lỗi khi gọi API danh mục:", err);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <ul className="menu lg:menu-horizontal rounded-box">
        <li>
          <a>About</a>
        </li>
        <li>
          <details>
            <summary>Categories</summary>
            <ul className="w-40 z-50 ">
              <li>
                <span className="loading loading-spinner loading-xs"></span>
              </li>
            </ul>
          </details>
        </li>
        <li>
          <a>Contact</a>
        </li>
      </ul>
    );
  }

  if (error) {
    return (
      <ul className="menu lg:menu-horizontal rounded-box">
        <li>
          <a>About</a>
        </li>
        <li>
          <details>
            <summary className="text-error">Categories (Lỗi)</summary>
            <ul className="w-40 z-50 ">
              <li>
                <a className="text-xs text-error">{error}</a>
              </li>
            </ul>
          </details>
        </li>
        <li>
          <a>Contact</a>
        </li>
      </ul>
    );
  }

  return (
    <ul className="menu lg:menu-horizontal rounded-box">
      <li>
        <a>About</a>
      </li>
      <li>
        <details close>
          <summary>Categories</summary>
          <ul className="w-40 z-50 ">
            <li>
              <Link to="/products">Tất cả sản phẩm</Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/products?categoryId=${category.id}`}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </li>
      <li>
        <a>Contact</a>
      </li>
    </ul>
  );
}
