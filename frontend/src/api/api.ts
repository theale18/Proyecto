export const BASE_URL = /*import.meta.env.VITE_API_BASE ||*/ "http://localhost:3001"; // ajusta si hace falta

// GET /users
export async function fetchUsers(): Promise<any[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Error fetching users");
  return res.json();
}

// POST /users (crear usuario)
export async function createUser(data: any) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  // Si el servidor devuelve status >= 400:
  if (!res.ok) {
    const errorJson = await res.json().catch(() => ({}));
    throw new Error(errorJson?.error || "No se pudo crear el usuario");
  }

  return res.json();
}

// src/api/api.ts

// ya están fetchUsers y createUser...

// GET /posts (con comentarios incluidos)
export async function fetchPosts(): Promise<any[]> {
  const res = await fetch(`${BASE_URL}/posts`);
  if (!res.ok) throw new Error("Error al obtener publicaciones");
  return res.json();
}

