// src/screens/ProfilePage.jsx
import React from "react";
import { AiOutlinePhone, AiOutlineHome } from "react-icons/ai";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-base-200">
        <p className="text-xl font-semibold text-red-500">
          Bạn chưa đăng nhập.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <div className="bg-base-100 shadow-xl rounded-2xl p-8 w-full max-w-lg text-center">
        {/* Avatar */}
        <div className="avatar mb-6">
          <div className="w-48 h-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4 mx-auto overflow-hidden">
            <img
              src={
                user.avatar ||
                "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
              }
              alt="User avatar"
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Tên và email */}
        <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
        <p className="text-gray-500 mb-6">{user.email}</p>

        {/* Thông tin chi tiết */}
        <div className="divider"></div>
        <div className="text-left space-y-3">
          {/* Số điện thoại */}
          <p className="flex items-center gap-2">
            <AiOutlinePhone className="text-primary w-5 h-5" />
            <span className="text-gray-600 font-medium">Số điện thoại:</span>
            <span>{user.phoneNumber || "Chưa cập nhật"}</span>
          </p>

          {/* Địa chỉ */}
          <p className="flex items-start gap-2">
            <AiOutlineHome className="text-primary w-5 h-5 mt-1" />
            <span className="text-gray-600 font-medium">Địa chỉ:</span>
            <span className="flex-1">
              {user.defaultAddress || "Chưa cập nhật"}
            </span>
          </p>
        </div>

        {/* Nút hành động */}
        <div className="mt-8">
          <button
            className="w-full py-3 px-4 rounded-lg font-semibold 
                       bg-black text-white 
                       hover:bg-gray-800 transition duration-150"
          >
            Chỉnh sửa hồ sơ
          </button>
        </div>
      </div>
    </div>
  );
}
