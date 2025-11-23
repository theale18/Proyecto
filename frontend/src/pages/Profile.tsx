import { useContext, useEffect, useState } from "react";
// import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface Post {
  id: number;
  description: string;
  images?: string[];
}

interface Comment {
  id: number;
  postId: number;
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [commentsCount, setCommentsCount] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Traigo solo publicaciones del usuario
        const resPosts = await fetch(
          `http://localhost:3001/posts?userId=${user.id}`
        );
        const dataPosts = await resPosts.json();

        setPosts(dataPosts);

        // Traigo TODOS los comentarios para poder contar por post
        const resComments = await fetch("http://localhost:3001/comments");
        const dataComments: Comment[] = await resComments.json();

        const counts: Record<number, number> = {};
        dataPosts.forEach((post: Post) => {
          counts[post.id] = dataComments.filter(
            (c) => c.postId === post.id
          ).length;
        });

        setCommentsCount(counts);
      } catch (error) {
        console.log("Error al cargar publicaciones del usuario:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (!user) return null; // Seguridad adicional

  return (
    <div className="profile-container">
      <h2>Perfil de {user.nickName}</h2>

      <button 
        className="logout-btn"
        onClick={() => {
          logout();
          navigate("/login");
        }}
      >
        Cerrar sesión
      </button>

      <hr />

      {loading && <p>Cargando tus publicaciones...</p>}

      <div className="user-posts">
        {posts.length === 0 && !loading && (
          <p>No tenés publicaciones todavía.</p>
        )}

        {posts.map((post) => (
          <div key={post.id} className="user-post-card">

            <p className="user-post-description">{post.description}</p>

            {post.images && post.images.length > 0 && (
              <div className="user-post-images">
                {post.images.map((img, i) => (
                  <img 
                    key={i} 
                    src={img} 
                    alt="imagen del post" 
                    className="user-post-img"
                  />
                ))}
              </div>
            )}

            <p className="user-post-comments">
              Comentarios: {commentsCount[post.id] || 0}
            </p>

            <button 
              className="see-more-btn"
              onClick={() => navigate(`/post/${post.id}`)}
            >
              Ver más
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
