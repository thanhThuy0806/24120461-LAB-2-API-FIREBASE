import { useState } from "react";
import api from "../api/axios";
import "../App.css";

function Register({ goToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        email: email,
        password: password,
      });

      alert("Đăng kí thành công thông qua Backend!");
      goToLogin();
    } catch (error) {
      console.error("Lỗi đăng ký:", error.response?.data || error.message);
      const errorDetail = error.response?.data?.detail || "Đã có lỗi xảy ra";
      alert("Lỗi đăng ký: " + errorDetail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister} disabled={loading}>
        {loading ? "Đang xử lý..." : "Đăng ký"}
      </button>

      <p>
        Đã có tài khoản?{" "}
        <span onClick={goToLogin} style={{ color: "blue", cursor: "pointer" }}>
          Đăng nhập ngay
        </span>
      </p>
    </div>
  );
}

export default Register;
