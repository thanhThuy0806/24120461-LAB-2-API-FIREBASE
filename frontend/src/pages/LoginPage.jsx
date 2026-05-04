import { useState } from "react";
import api from "../api/axios";
import "../App.css";

function LogIn({ goToRegister, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", {
        email: email,
        password: password,
      });

      console.log("Toàn bộ response:", res);
      console.log("Data từ Backend:", res.data);
      console.log("Các keys có trong res.data:", Object.keys(res.data));

      let token = null;
      if (res.data.access_token) {
        token = res.data.access_token;
        console.log("Found access_token");
      } else if (res.data.idToken) {
        token = res.data.idToken;
        console.log("Found idToken");
      } else if (res.data.token) {
        token = res.data.token;
        console.log("Found token");
      } else if (res.data.id_token) {
        token = res.data.id_token;
        console.log("Found id_token");
      }

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("uid", res.data.uid);
        console.log("Token saved:", token.substring(0, 20) + "...");
        onLoginSuccess(res.data);
      } else {
        console.error("Không tìm thấy token trong response!", res.data);
        alert("Backend không trả về token. Kiểm tra lại API.");
        return;
      }
    } catch (error) {
      console.error("Lỗi chi tiết:", error.response?.data || error.message);
      alert(
        "Đăng nhập thất bại: " +
          (error.response?.data?.detail || "Vui lòng kiểm tra console")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Đang xác thực..." : "Đăng nhập"}
      </button>

      <p>
        Chưa có tài khoản?{" "}
        <span
          onClick={goToRegister}
          style={{ color: "blue", cursor: "pointer" }}
        >
          Đăng ký ngay
        </span>
      </p>
    </div>
  );
}

export default LogIn;
