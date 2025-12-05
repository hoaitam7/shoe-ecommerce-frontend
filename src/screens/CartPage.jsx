// src/screens/CartPage.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";

export default function CartPage() {
  const { cartItems, totalItems, subtotal, updateQuantity, removeFromCart } =
    useCart();
  const navigate = useNavigate();

  const formatUSD = (amount) =>
    amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng trống! Không thể thanh toán.");
      return;
    }
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Giỏ hàng của bạn đang trống!
        </h2>
        <p>Hãy quay lại trang sản phẩm để thêm món đồ yêu thích.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl">
      <h1 className="text-3xl font-extrabold mb-6">
        Giỏ hàng của bạn ({totalItems} sản phẩm)
      </h1>

      {/* Danh sách sản phẩm */}
      <div className="space-y-4 mb-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-base-100"
          >
            {/* Thông tin sản phẩm */}
            <div className="flex items-center space-x-4 flex-1">
              <img
                src={
                  item.img
                    ? "/images/" + item.img
                    : "/images/giay-basic-mac-dinh.jpg"
                }
                alt={item.name}
                className="w-20 h-20 object-cover rounded-md flex-shrink-0"
              />
              <div>
                <h3 className="font-semibold text-base-content text-lg">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500">{formatUSD(item.price)}</p>
              </div>
            </div>

            {/* Số lượng, chỉnh sửa và tổng tiền */}
            <div className="flex flex-col items-end space-y-2">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="btn btn-xs btn-outline"
                >
                  <Minus size={14} />
                </button>

                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, parseInt(e.target.value) || 1)
                  }
                  className="input input-bordered input-xs w-14 text-center"
                  min="1"
                />

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="btn btn-xs btn-outline"
                >
                  <Plus size={14} />
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="btn btn-xs btn-error text-white"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <p className="font-bold text-neutral text-lg">
                {formatUSD(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tổng cộng */}
      <div className="border-t pt-6">
        <div className="flex justify-between text-2xl font-bold mb-6">
          <span>Tổng cộng:</span>
          <span className="text-neutral">{formatUSD(subtotal)}</span>
        </div>

        <div className="flex justify-center mt-6">
          <button
            className="btn btn-neutral font-bold text-white transition duration-300 hover:bg-black/90"
            onClick={handleCheckout}
          >
            Tiến hành đặt hàng
          </button>
        </div>
      </div>
    </div>
  );
}
