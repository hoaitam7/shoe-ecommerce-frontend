/* eslint-disable react-refresh/only-export-components */
// src/context/CartContext.jsx (Tiếp tục)
import { useCart } from './../context/CartContext';

function GlobalToast() {
    const { toastMessage } = useCart(); // Lấy thông báo từ Context

    if (!toastMessage) {
        return null; // Không hiển thị nếu không có thông báo
    }

    // Xác định class CSS dựa trên loại thông báo
    const alertClass = `alert alert-${toastMessage.type}`;

    return (
        // Đảm bảo dùng 'fixed' và z-index cao
        <div className="toast toast-bottom toast-end fixed z-[9999]">
            <div className={alertClass}>
                <span>{toastMessage.message}</span>
            </div>
        </div>
    );
}