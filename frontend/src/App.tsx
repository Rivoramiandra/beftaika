import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/publique/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/profile/Profile";

// import Dashboard from "./pages/admin/Dashboard";

function App() {
  return (
    <BrowserRouter>

      {/* 🔥 TOAST GLOBAL */}
      <Toaster position="top-right" />

      <Routes>

        {/* 🌍 PUBLIC */}
        <Route path="/" element={<Home />} />

        {/* 🔐 AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 👤 USER */}
        <Route path="/profile" element={<Profile />} />

        {/* 🛡️ ADMIN (future) */}
        {/* <Route path="/admin/dashboard" element={<Dashboard />} /> */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;