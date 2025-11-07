import React, { useState } from "react";
import useUserStore from "../store/userStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const setCredentials = useUserStore((s) => s.setCredentials);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !password.trim()) return alert("Please enter username and password");
    setCredentials(name.trim(), password.trim());
    navigate("/dashboard");
  };

  return (
    <div className="page-center">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Welcome Back 👋</h2>
        <p className="muted">Login to access your dashboard</p>

        <input
          className="input"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          className="input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn primary" type="submit">Sign In</button>

        <div className="login-cta">
          <small>Hint: You can enter anything 🙂</small>
        </div>
      </form>
    </div>
  );
}
