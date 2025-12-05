// src/admin/screens/Dashboard.jsx
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from "recharts";

export default function Dashboard() {
  const salesData = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 9800 },
    { month: "Mar", revenue: 14300 },
    { month: "Apr", revenue: 12800 },
    { month: "May", revenue: 15200 },
    { month: "Jun", revenue: 13700 },
  ];

  const customerData = [
    { name: "Mới", value: 40 },
    { name: "Quay lại", value: 60 },
  ];
  const COLORS = ["#3b82f6", "#10b981"];

  const orders = [
    { id: "#001", customer: "Nguyễn Văn A", total: "$230", status: "Đã giao" },
    { id: "#002", customer: "Trần Thị B", total: "$410", status: "Đang xử lý" },
    { id: "#003", customer: "Phạm Văn C", total: "$120", status: "Đã huỷ" },
  ];

  return (
    <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Tổng doanh thu" value="$82,430" color="bg-green-500" />
        <StatCard title="Đơn hàng mới" value="312" color="bg-blue-500" />
        <StatCard title="Khách hàng mới" value="89" color="bg-yellow-500" />
        <StatCard title="Tỉ lệ hoàn thành" value="94%" color="bg-purple-500" />
      </div>

      {/* Biểu đồ doanh thu và khách hàng */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Doanh thu 6 tháng gần nhất</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Phân loại khách hàng</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={customerData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                label
              >
                {customerData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bảng đơn hàng gần nhất */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Đơn hàng gần đây</h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="text-left border-b">
            <tr>
              <th className="py-2">Mã đơn</th>
              <th>Tên khách hàng</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.total}</td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hoạt động gần đây */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Hoạt động gần đây</h2>
        <ul className="space-y-3 text-gray-700">
          <li>• Nguyễn Văn A vừa đặt hàng mới #004</li>
          <li>• Hệ thống đã cập nhật trạng thái đơn #002</li>
          <li>• Trần Thị B đăng ký tài khoản mới</li>
          <li>• Sản phẩm “Tai nghe Bluetooth” vừa được thêm</li>
        </ul>
      </div>
    </div>
  );
}

/* Component phụ */
function StatCard({ title, value, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center space-x-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color}`}>
        <span className="text-lg font-semibold">★</span>
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  let color =
    status === "Đã giao"
      ? "bg-green-100 text-green-700"
      : status === "Đang xử lý"
      ? "bg-blue-100 text-blue-700"
      : "bg-red-100 text-red-700";
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
      {status}
    </span>
  );
}
