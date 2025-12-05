import React, { useEffect, useState } from "react";
import { Trash2, Eye, X, Send } from "lucide-react";
import api from "./../../service/api";
import toast from "react-hot-toast";
// Danh sách trạng thái hợp lệ (Phải khớp với Enum OrderStatus của Spring Boot)
const STATUS_OPTIONS = ["PENDING", "SHIPPED", "CANCELED"];

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  // 1. Hàm Tải danh sách đơn hàng
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Fetch orders failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 2. Hàm cập nhật trạng thái (API call)
  const updateStatus = async (orderId, status) => {
    setIsUpdating(true);
    try {
      const res = await api.patch(`/orders/${orderId}/status?value=${status}`);

      // Cập nhật danh sách
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? res.data : order))
      );

      // Nếu modal đang mở
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(res.data);
      }

      console.log(`Updated order ${orderId} to ${status}`);
    } catch (err) {
      console.error("Update status failed:", err);
      toast.error(
        "Cập nhật trạng thái thất bại: Đơn hàng đã bị hủy hoặc không hợp lệ."
      );
    } finally {
      setIsUpdating(false);
    }
  };

  // 3. Hàm xóa đơn
  const handleDelete = async (id) => {
    if (!window.confirm("Xác nhận xóa đơn hàng này?")) return;
    try {
      await api.delete(`/orders/${id}`);
      toast.success("Đã xóa đơn hàng thành công");
      fetchOrders();
    } catch (err) {
      console.error("Delete order failed:", err);
    }
  };

  // 4. Mở modal
  const handleOpenModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
  };

  // 5. Xử lý khi nhấn “Cập nhật”
  const handleStatusChangeFromModal = () => {
    if (!newStatus || !selectedOrder) return;

    const current = selectedOrder.status;
    const next = newStatus;

    // Luồng hợp lệ
    const validTransitions = {
      PENDING: ["SHIPPED", "CANCELED"],
      SHIPPED: [],
      CANCELED: [],
    };

    // Kiểm tra hợp lệ
    if (!validTransitions[current]?.includes(next)) {
      toast.error(`Không thể chuyển từ ${current} sang ${next}.`);
      setNewStatus(current); // trả về trạng thái cũ
      return;
    }

    // Gọi API nếu hợp lệ
    updateStatus(selectedOrder.id, next);
  };

  return (
    <div className="p-8 bg-base-200 min-h-screen space-y-6">
      <h1 className="text-3xl font-bold text-primary">🧾 Quản lý đơn hàng</h1>

      <div className="card bg-base-100 shadow-md border border-base-300 p-6">
        {loading ? (
          <div className="text-center py-6">
            <span className="loading loading-spinner loading-md text-primary"></span>
            <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
          </div>
        ) : orders.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Chưa có đơn hàng nào.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Mã đơn</th>
                  <th>Ngày đặt</th>
                  <th>Trạng thái</th>
                  <th>Tổng tiền (USD)</th>
                  <th>Số sản phẩm</th>
                  <th className="text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.id}</td>
                    <td>{new Date(order.orderDate).toLocaleString()}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td>{order.totalAmount}</td>
                    <td>{order.items?.length}</td>
                    <td className="text-center flex justify-center gap-2">
                      <button
                        onClick={() => handleOpenModal(order)}
                        className="btn btn-sm btn-outline btn-info flex items-center gap-1"
                      >
                        <Eye size={16} /> Xem/Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="btn btn-sm btn-outline btn-error flex items-center gap-1"
                      >
                        <Trash2 size={16} /> Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* --- Modal chi tiết đơn hàng --- */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-20 z-50">
          <div className="bg-white w-full max-w-3xl rounded shadow-lg p-6 relative">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 btn btn-ghost btn-sm"
            >
              <X size={18} />
            </button>
            <h2 className="text-2xl font-bold mb-4 text-primary">
              Chi tiết đơn hàng #{selectedOrder.id}
            </h2>

            {/* Thay đổi trạng thái */}
            <div className="flex items-center space-x-4 mb-4 border p-3 rounded bg-gray-50">
              <strong className="w-24">Trạng thái:</strong>

              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="select select-bordered select-sm flex-grow"
                disabled={isUpdating}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button
                onClick={handleStatusChangeFromModal}
                className="btn btn-sm btn-primary flex items-center gap-1"
                disabled={isUpdating || newStatus === selectedOrder.status}
              >
                {isUpdating ? (
                  <>
                    <span className="loading loading-spinner loading-xs"></span>
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Cập nhật
                  </>
                )}
              </button>
            </div>

            <p className="mb-4 text-sm text-gray-600">
              Ngày đặt: {new Date(selectedOrder.orderDate).toLocaleString()}
            </p>

            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Sản phẩm</th>
                    <th>Số lượng</th>
                    <th>Đơn giá (USD)</th>
                    <th>Thành tiền (USD)</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item, idx) => (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>{item.productName}</td>
                      <td>{item.quantity}</td>
                      <td>{item.unitPrice}</td>
                      <td>{item.subTotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-right font-semibold text-xl">
              Tổng tiền: {selectedOrder.totalAmount} USD
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Component phụ hiển thị trạng thái
const StatusBadge = ({ status }) => {
  let color = "badge-neutral";
  switch (status) {
    case "PENDING":
      color = "badge-warning";
      break;
    case "SHIPPED":
      color = "badge-success";
      break;
    case "CANCELED":
      color = "badge-error";
      break;
    default:
      color = "badge-neutral";
  }

  return (
    <span className={`badge ${color} badge-outline badge-md`}>{status}</span>
  );
};
