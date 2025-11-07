import React from "react";
import useUserStore from "../store/userStore";
import { FaSun, FaMoon, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const username = useUserStore((s) => s.username);
  const toggleTheme = useUserStore((s) => s.toggleTheme);
  const theme = useUserStore((s) => s.theme);
  const clearUser = useUserStore((s) => s.clearUser);
  const navigate = useNavigate();

  function logout() {
    clearUser();
    navigate("/");
  }

  return (
    <header className="header">
      <div className="brand">Mini Dashboard</div>

      <div className="header-right">
        <div className="welcome">WELCOME, <span className="username">{username}</span></div>

        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "light" ? <FaMoon /> : <FaSun />}
        </button>

        <button className="logout-btn" onClick={logout} title="Logout">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </header>
  );
}
