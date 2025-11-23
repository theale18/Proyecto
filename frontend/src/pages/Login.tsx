// src/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../api/api";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

const FIXED_PASSWORD = "123456";

export const Login: React.FC = () => {
  const [nickName, setNickName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nickName.trim()) {
      setError("El nickName es requerido");
      return;
    }
    if (!password) {
      setError("La contraseña es requerida");
      return;
    }

    setLoading(true);
    try {
      const users = await fetchUsers();
      const found = users.find(
        (u: any) => String(u.nickName).toLowerCase() === nickName.trim().toLowerCase()
      );

      if (!found) {
        setError("Usuario no encontrado.");
        setLoading(false);
        return;
      }

      if (password !== FIXED_PASSWORD) {
        setError("Contraseña incorrecta.");
        setLoading(false);
        return;
      }

      // Login simulado: guardamos user en contexto (puede incluir token falso si quieres)
      login(found);
      navigate("/"); // redirigir a Home
    } catch (err) {
      console.error(err);
      setError("Error al conectarse con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>

        {error && <div className="alert error">{error}</div>}

        <label>
          NickName
          <input
            value={nickName}
            onChange={(e) => setNickName(e.target.value)}
            placeholder="Tu nickName"
            required
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña (usa 123456)"
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Validando..." : "Entrar"}
        </button>

        <p className="note">Contraseña fija para el simulado: <strong>123456</strong></p>
      </form>
    </div>
  );
};
