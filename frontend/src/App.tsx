// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { NavBar } from "./components/NavBar";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
// import { Profile } from "./pages/Profile";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Profile from "./pages/Profile";

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
            {/* /create, /post/:id, etc. */}
          </Route>

          {/* 404 */}
          <Route path="*" element={<div style={{ padding: "1rem" }}>No encontrado</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};
