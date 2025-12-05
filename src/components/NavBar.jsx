import React from "react";
import { Link } from "react-router-dom";
import SearchBox from "./SearchBox"; // Giữ nguyên như bạn
import CartDropdown from "./CartDropdown";
import UserDropdown from "./UserDropdown";
import MenuDropdown from "./MenuDropdown";

export default function NavBar() {
  return (
    <div className="navbar bg-base-100 shadow-md">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost text-xl">
          LOGO
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <MenuDropdown />
      </div>

      <div className="navbar-end flex items-center gap-2">
        <SearchBox />

        <button className="btn btn-ghost btn-circle lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <CartDropdown />
        <UserDropdown />
      </div>
    </div>
  );
}
