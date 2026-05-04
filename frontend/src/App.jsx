import { useState, useEffect } from "react";
import LogIn from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import DashBoard from "./pages/Dashboard";

function App() {
  const [isRegisterPage, setIsRegisterPage] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    console.log("Dữ liệu Backend trả về:", userData);
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    const token = userData.idToken || userData.token || userData.access_token;

    if (token) {
      localStorage.setItem("token", token);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.clear();
  };

  return (
    <div className="container">
      {user ? (
        <DashBoard user={user} onLogout={handleLogout} />
      ) : isRegisterPage ? (
        <Register goToLogin={() => setIsRegisterPage(false)} />
      ) : (
        <LogIn
          goToRegister={() => setIsRegisterPage(true)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}

export default App;
