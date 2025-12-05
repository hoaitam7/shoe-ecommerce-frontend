// src/screens/ProductDetailPage.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Loading from "./../components/Loading";
import { useCart } from "../context/CartContext";
import api from "./../service/api";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  // --- LOGIC GỌI API ---
  useEffect(() => {
    const fetchProductDetail = async () => {
      if (!id) {
        setError("Không tìm thấy ID sản phẩm.");
        setLoading(false);
        return;
      }
      try {
        const apiUrl = `/products/${id}`;
        const response = await api.get(apiUrl);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setError(`Lỗi: Không tìm thấy sản phẩm có ID ${id}.`);
        setLoading(false);
        console.error("Lỗi khi gọi API chi tiết:", err);
      }
    };
    fetchProductDetail();
  }, [id]);

  // --- LOGIC XỬ LÝ SỐ LƯỢNG ---
  const handleQuantityChange = (type) => {
    if (type === "inc" && quantity < product.stock_quantity) {
      setQuantity(quantity + 1);
    } else if (type === "dec" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // --- BIẾN PHỤ TRỢ (DÙNG CHO LOGIC & JSX) ---
  const isAvailable = product?.stock_quantity > 0; // Sử dụng optional chaining để an toàn hơn
  const badgeClass = isAvailable
    ? "badge-outline text-base-content"
    : "badge-neutral text-white";
  const badgeText = isAvailable
    ? `Còn hàng (${product?.stock_quantity})`
    : "Hết hàng";

  // --- LOGIC XỬ LÝ NÚT THÊM VÀO GIỎ HÀNG (CHỈ GIỮ LẠI PHẦN TỐI ƯU) ---
  const handleAddToCart = () => {
    if (!product || !isAvailable) {
      // Không làm gì nếu sản phẩm chưa load xong hoặc hết hàng
      return;
    }

    // Tạo object sản phẩm với các trường cần thiết (id, name, price, imageUrl)
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img, // Giả sử trường này tồn tại
    };

    // Gọi hàm từ Context, truyền sản phẩm và số lượng đã chọn
    addToCart(item, quantity);
  };

  // --- XỬ LÝ TRẠNG THÁI HIỂN THỊ ---
  if (loading) {
    return <Loading />;
  }
  if (error) {
    return <div className="text-center py-10 text-red-600">Lỗi: {error}</div>;
  }
  if (!product) {
    return (
      <div className="text-center py-10">Không tìm thấy sản phẩm này.</div>
    );
  }

  // --- RENDERING GIAO DIỆN CHÍNH ---
  return (
    <div className="container mx-auto py-10 px-4 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <img
            src={
              product.img
                ? "/images/" + product.img
                : "/images/giay-basic-mac-dinh.jpg"
            }
            alt={product.name}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold text-base-content">
            {product.name}
          </h1>

          <span className={`badge font-semibold ${badgeClass}`}>
            {badgeText}
          </span>

          <p className="text-5xl font-extrabold text-base-content border-b border-gray-200 pb-4">
            {product.price.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>

          <p className="text-base-content/80">{product.description}</p>

          <div className="flex items-center space-x-4 pt-4">
            <span className="font-semibold text-base-content">Số lượng:</span>
            <div className="join border border-gray-300 rounded-lg">
              <button
                className="join-item btn btn-sm btn-ghost hover:bg-gray-200"
                onClick={() => handleQuantityChange("dec")}
                disabled={quantity <= 1} // Vô hiệu hóa nút nếu số lượng là 1
              >
                —
              </button>
              <input
                className="join-item input input-sm w-16 text-center focus:outline-none"
                type="text"
                value={quantity}
                readOnly
              />
              <button
                className="join-item btn btn-sm btn-ghost hover:bg-gray-200"
                onClick={() => handleQuantityChange("inc")}
                disabled={quantity >= product.stock_quantity || !isAvailable} // Vô hiệu hóa nếu hết hàng hoặc max stock
              >
                +
              </button>
            </div>
          </div>
          <div className="pt-6">
            <button
              className="btn btn-lg btn-neutral w-full font-bold rounded-lg transition duration-300"
              onClick={handleAddToCart}
              disabled={!isAvailable} // Vô hiệu hóa nếu hết hàng
            >
              Thêm vào Giỏ hàng
            </button>
          </div>
        </div>
      </div>

      <div className="py-10">
        <div role="tablist" className="tabs tabs-bordered">
          {/* Tab Mô Tả */}
          <input
            type="radio"
            name="product_tabs"
            role="tab"
            className="tab text-base-content"
            aria-label="Mô Tả"
            defaultChecked
          />
          <div
            role="tabpanel"
            className="tab-content p-6 border-b border-gray-200"
          >
            <h3 className="font-semibold mb-3">Thông tin chi tiết</h3>
            <p>{product.description}</p>
          </div>

          {/* Tab Đánh Giá */}
          <input
            type="radio"
            name="product_tabs"
            role="tab"
            className="tab text-base-content"
            aria-label="Đánh Giá"
          />
          <div
            role="tabpanel"
            className="tab-content p-6 border-b border-gray-200"
          >
            <div className="rating rating-md mb-3">
              <input
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-black"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-black"
              />
              <input
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-black"
              />
              <input
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-black"
              />
              <input
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-black"
              />
            </div>
            <p>Chưa có đánh giá nào.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
