import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import api from "../service/api"; //

// --- LẤY USER TỪ LOCAL STORAGE ---
const getUserFromLocalStorage = () => {
  const userJSON = localStorage.getItem("user");
  if (!userJSON) return null;
  try {
    return JSON.parse(userJSON);
  } catch (e) {
    console.error("Lỗi parse user:", e);
    return null;
  }
};

export default function CheckoutPage() {
  const { cartItems, subtotal, totalItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "COD",
  });

  const [feedbackMessage, setFeedbackMessage] = useState({
    type: "",
    text: "",
  });

  const showFeedback = (text, type = "error") => {
    setFeedbackMessage({ type, text });
    setTimeout(() => setFeedbackMessage({ type: "", text: "" }), 4000);
  };

  // --- TỰ ĐIỀN THÔNG TIN USER ---
  useEffect(() => {
    const user = getUserFromLocalStorage();
    if (user) {
      setCustomerInfo({
        name: user.name || "",
        email: user.email || "",
        phone: user.phoneNumber || "",
        address: user.defaultAddress || "",
        paymentMethod: "COD",
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const formatUSD = (amount) =>
    amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const mapCartToItems = () =>
    cartItems.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
      unitPrice: item.price,
      subTotal: item.price * item.quantity,
      productName: item.name,
    }));

  // --- XỬ LÝ ĐẶT HÀNG ---
  const handlePlaceOrder = async () => {
    const user = getUserFromLocalStorage();

    if (!user || !user.id) {
      showFeedback("Bạn cần đăng nhập để đặt hàng.", "error");
      return;
    }

    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      showFeedback("Vui lòng nhập đầy đủ thông tin giao hàng.", "warning");
      return;
    }

    if (cartItems.length === 0) {
      showFeedback("Giỏ hàng trống.", "warning");
      return;
    }

    const orderPayload = {
      status: "PENDING",
      orderDate: new Date().toISOString(),
      totalAmount: subtotal,
      userId: user.id,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      shippingAddress: customerInfo.address,
      paymentMethod: "COD",
      items: mapCartToItems(),
    };

    try {
      const response = await api.post("/orders", orderPayload); // 🔥 dùng axios config

      if (response.status === 200 || response.status === 201) {
        clearCart();
        showFeedback("Đặt hàng thành công!", "success");
        setTimeout(() => navigate("/"), 1000);
      } else {
        showFeedback("Đặt hàng thất bại.", "error");
      }
    } catch (error) {
      console.error("Lỗi API:", error.response || error);
      if (error.response?.status === 403) {
        showFeedback(
          "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
          "error"
        );
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        showFeedback("Không thể kết nối đến máy chủ.", "error");
      }
    }
  };

  // --- GIAO DIỆN ---
  return (
    <div className="container mx-auto py-10 px-4 max-w-7xl">
      {feedbackMessage.text && (
        <div className="toast toast-end z-50">
          <div
            className={`alert ${
              feedbackMessage.type === "success"
                ? "alert-success"
                : feedbackMessage.type === "warning"
                ? "alert-warning"
                : "alert-error"
            } shadow-lg`}
          >
            <span>{feedbackMessage.text}</span>
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-8">
        Xác nhận Đơn hàng ({totalItems} sản phẩm)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Form khách hàng */}
        <div className="lg:col-span-2">
          <div className="card bg-white shadow-xl p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6 border-b pb-3">
              Thông tin Khách hàng & Giao hàng
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={customerInfo.name}
                onChange={handleChange}
                placeholder="Họ và tên"
                className="input input-bordered w-full"
              />
              <input
                type="email"
                name="email"
                value={customerInfo.email}
                onChange={handleChange}
                placeholder="Email"
                className="input input-bordered w-full"
              />
              <input
                type="tel"
                name="phone"
                value={customerInfo.phone}
                onChange={handleChange}
                placeholder="Số điện thoại"
                className="input input-bordered w-full"
              />
              <textarea
                name="address"
                value={customerInfo.address}
                onChange={handleChange}
                placeholder="Địa chỉ giao hàng"
                className="textarea textarea-bordered w-full h-24"
              ></textarea>
            </div>

            <div className="text-sm text-gray-500 mt-6 border-t pt-4">
              Thanh toán khi nhận hàng (COD).
            </div>
          </div>
        </div>

        {/* Tóm tắt đơn hàng */}
        <div className="lg:col-span-1">
          <div className="card bg-white shadow-xl p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6 border-b pb-3">
              Tóm tắt Đơn hàng
            </h2>

            <ul className="space-y-3 mb-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} (x{item.quantity})
                  </span>
                  <span>{formatUSD(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="divider my-2"></div>

            <div className="flex justify-between text-lg font-bold bg-gray-900 text-white rounded-lg px-4 py-2 mb-4">
              <span>Tổng cộng:</span>
              <span>{formatUSD(subtotal)}</span>
            </div>

            <button
              className="w-full py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition"
              onClick={handlePlaceOrder}
            >
              HOÀN TẤT ĐẶT HÀNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
