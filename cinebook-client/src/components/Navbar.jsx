import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <div
        className="text-2xl font-bold text-yellow-400 cursor-pointer"
        onClick={() => navigate("/")}
      >
        CineBook
      </div>

      <div className="space-x-4">
        {!token && (
          <>
            {/* Guest links */}
            <Link to="/login" className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded">
              Login
            </Link>
            <Link to="/register" className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded">
              Register
            </Link>
          </>
        )}

        {token && role === "User" && (
          <>
            {/* Logged-in user links */}
            <span>Hello, {username}</span>
            <Link to="/movies" className="hover:text-yellow-400">
              Movies
            </Link>
            <Link to="/my-bookings" className="hover:text-yellow-400">
              My Bookings
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}

        {token && role === "Admin" && (
          <>
            {/* Admin links */}
            <span>Hello, Admin</span>
            <Link to="/admin" className="hover:text-yellow-400">
              Admin Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
