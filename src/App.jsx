import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import useUserStore from "./store/userStore";
import { useEffect } from "react";

function App() {
  const theme = useUserStore((s) => s.theme);
  // keep theme as CSS attribute on body
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

function ProtectedRoute({ children }) {
  const username = useUserStore((s) => s.username);
  if (!username) return <Navigate to="/" replace />;
  return children;
}

export default App;
