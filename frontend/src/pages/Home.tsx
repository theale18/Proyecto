// src/pages/Home.tsx
import React, { useEffect, useState } from "react";
import { fetchPosts } from "../api/api";
import { PostCard } from "../components/PostCard";
import "../styles/home.css";

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data.reverse()); // recientes primero
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="home-container">

      {/* Banner */}
      <section className="banner">
        <h1>Bienvenido a UnaHur Anti-Social Net</h1>
        <p>El lugar donde compartimos, discutimos y antisocializamos… juntos.</p>
      </section>

      {/* Sección “sobre nosotros” */}
      <section className="about">
        <h2>Sobre el proyecto</h2>
        <p>
          Esta red social fue creada para el TP de Desarrollo Web. 
          Aquí puedes explorar publicaciones, comentar y crear tus propios aportes.
        </p>
      </section>

      <h2 className="feed-title">Publicaciones recientes</h2>

      {/* Feed */}
      {loading ? (
        <p>Cargando publicaciones...</p>
      ) : posts.length === 0 ? (
        <p>No hay publicaciones aún.</p>
      ) : (
        posts.map(post => (
          <PostCard
            key={post.id}
            id={post.id}
            description={post.description}
            images={post.images}
            tags={post.tags}
            comments={post.comments}
          />
        ))
      )}

    </div>
  );
};
