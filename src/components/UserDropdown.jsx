// src/components/UserDropdown.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function UserDropdown() {
  const navigate = useNavigate();

  // Lấy thông tin user từ localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user?.token;

  const handleLogout = () => {
    localStorage.removeItem("user");
    console.log("User logged out.");
    navigate("/"); // sau logout quay về trang chủ
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle avatar"
      >
        <div className="w-10 rounded-full">
          <img
            alt="User Avatar"
            src={
              isLoggedIn
                ? user.avatar ||
                  "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
                : "/images/unknow.jpg"
            }
          />
        </div>
      </div>

      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
      >
        {isLoggedIn ? (
          <>
            <li>
              <button
                onClick={handleProfile}
                className="justify-between w-full text-left"
              >
                Profile
                <span className="badge">New</span>
              </button>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <button onClick={handleLogout} className="w-full text-left">
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <button onClick={handleLogin} className="w-full text-left">
              Login
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
