/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";

const CART_STORAGE_KEY = "ecom_shopping_cart";
const CartContext = createContext();

// Hook truy cập context
export function useCart() {
  return useContext(CartContext);
}

// Provider
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Lỗi khi đọc localStorage:", error);
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = "success") => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Lưu giỏ hàng xuống localStorage mỗi khi thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Lỗi khi ghi localStorage:", error);
    }
  }, [cartItems]);

  // ======= CÁC HÀM XỬ LÝ GIỎ HÀNG =======

  // Thêm vào giỏ hàng
  const addToCart = (product, quantityToAdd = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: quantityToAdd }];
    });
    showToast(`Đã thêm ${quantityToAdd} sản phẩm ${product.name}!`, "success");
  };

  // Cập nhật số lượng sản phẩm
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      // Nếu người dùng nhập 0 thì tự động xóa sản phẩm
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
    showToast("Đã cập nhật số lượng sản phẩm.", "info");
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
    showToast("Đã xóa sản phẩm khỏi giỏ hàng.", "info");
  };

  // Xóa toàn bộ giỏ hàng
  const clearCart = () => {
    setCartItems([]);
    showToast("Giỏ hàng đã được làm trống.", "info");
  };

  // Tổng số lượng & tổng tiền
  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const contextValue = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
    toastMessage,
    showToast,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
      <GlobalToast />
    </CartContext.Provider>
  );
};

// ======= COMPONENT TOAST =======
const GlobalToast = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;
  const alertClass = `alert alert-${
    toastMessage.type === "success" ? "success" : "info"
  }`;
  return (
    <div className="toast toast-bottom toast-end fixed z-[9999]">
      <div className={alertClass}>
        <span>{toastMessage.message}</span>
      </div>
    </div>
  );
};
