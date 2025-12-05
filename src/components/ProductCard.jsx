import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
// 1. Nhận thêm 'id' trong props
export default function ProductCard({ id, name, price, description, img }) {
  const { addToCart } = useCart();
  // Thêm State để quản lý việc hiển thị Toast
  // Hàm xử lý định dạng tiền tệ (tùy chọn)
  const formatPrice = (p) => {
    // Giả sử price là một số (ví dụ: 189.99)
    return p.toLocaleString("vi-VN", { style: "currency", currency: "USD" });
  };
  //  Hàm xử lý khi nhấn Buy Now
  const handleBuyNow = () => {
    // Tạo đối tượng sản phẩm để thêm vào giỏ hàng
    const productToAdd = {
      id,
      name,
      price,
      img,
    };
    addToCart(productToAdd);
  };

  //   console.log(img);
  return (
    <div
      className="card bg-base-100 w-full shadow-md
            hover:shadow-xl hover:scale-[1.02] 
            transition-all duration-300 ease-in-out cursor-pointer"
    >
      <figure>
        <img
          src={img ? "/images/" + img : "/images/giay-basic-mac-dinh.jpg"}
          alt={name}
        />
      </figure>

      <div className="card-body">
        {/* 💥 Dùng Link để click vào tên sản phẩm cũng chuyển hướng */}
        <Link to={`/products/${id}`} className="hover:text-primary">
          <h2 className="card-title">{name}</h2>
        </Link>

        <p>{description}</p>
        <div className="card-actions justify-end items-center">
          <p className="text-xl text-neutral-900 font-extralight">
            {formatPrice(price)}
          </p>

          {/* 2. Gán ID vào nút Detail */}
          {/* Dùng Link để tạo liên kết đến đường dẫn /product/:id */}
          <Link to={`/products/${id}`} className="btn btn-outline">
            Detail
          </Link>

          <button
            onClick={handleBuyNow} // Gắn hàm xử lý
            className="btn btn-neutral"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
