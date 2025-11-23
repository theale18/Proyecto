// src/pages/Register.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../api/api";
import { useAuth } from "../context/AuthContext";
import "../styles/register.css";

export const Register: React.FC = () => {
  const [nickName, setNickName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState(""); // opcional, depende de tu backend
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth(); // por si querés login automático

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validaciones básicas del lado del frontend
    if (!nickName.trim()) {
      setError("El nickName es requerido.");
      return;
    }
    if (!email.trim()) {
      setError("El email es requerido.");
      return;
    }

    setLoading(true);

    try {
      const newUser = await createUser({
        nickName,
        email,
        bio: bio || undefined
      });

      setSuccess("Usuario creado correctamente.");

      // OPCIÓN A: redirigir al login
      setTimeout(() => navigate("/login"), 1000);

      // OPCIÓN B (desactivada): loguear automáticamente
      // login(newUser);
      // navigate("/");

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error al crear el usuario.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Crear nuevo usuario</h2>

        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <label>
          NickName *
          <input
            value={nickName}
            onChange={(e) => setNickName(e.target.value)}
            placeholder="Ingresa un nick único"
            required
          />
        </label>

        <label>
          Email *
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            required
          />
        </label>

        <label>
          Bio (opcional)
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Algo sobre ti..."
            rows={3}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Creando usuario..." : "Registrarse"}
        </button>
      </form>
    </div>
  );
};
