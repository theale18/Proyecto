import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import '../styles/PostDetail'

interface Post {
  id: number;
  description: string;
  images?: string[];
  tags?: string[];
}

interface Comment {
  id: number;
  content: string;
  userNick: string;
}

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resPost = await fetch(`http://localhost:3001/posts/${id}`);
        const dataPost = await resPost.json();

        const resComments = await fetch(`http://localhost:3001/comments?postId=${id}`);
        const dataComments = await resComments.json();

        setPost(dataPost);
        setComments(dataComments);
      } catch (error) {
        console.log("Error al cargar el post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!commentText.trim()) {
      setErrorMsg("El comentario no puede estar vacío.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: commentText,
          userNick: user?.nickName || "Anon",
          postId: Number(id)
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        setErrorMsg(err.message || "No se pudo agregar el comentario.");
        return;
      }

      const newComment = await res.json();
      setComments((prev) => [...prev, newComment]);
      setCommentText("");
      setSuccessMsg("Comentario agregado con éxito ✔");

    } catch (error) {
      setErrorMsg("Error inesperado al enviar el comentario.");
    }
  };

  if (loading) return <p>Cargando publicación...</p>;
  if (!post) return <p>Publicación no encontrada.</p>;

  return (
    <div className="post-detail-container">
      <div className="post-card">
        
        <h2 className="post-title">Publicación #{post.id}</h2>
        <p className="post-description">{post.description}</p>

        {post.images && post.images.length > 0 && (
          <div className="post-images-grid">
            {post.images.map((img, index) => (
              <img key={index} src={img} alt="imagen del post" className="post-image" />
            ))}
          </div>
        )}

        <div className="post-tags">
          {post.tags?.map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      </div>

      <hr />

      <div className="comments-section">
        <h3>Comentarios ({comments.length})</h3>

        {comments.map((c) => (
          <div key={c.id} className="comment-card">
            <strong>{c.userNick}:</strong>
            <p>{c.content}</p>
          </div>
        ))}
      </div>

      <div className="add-comment">
        <h4>Agregar comentario</h4>

        {errorMsg && <p className="error-msg">{errorMsg}</p>}
        {successMsg && <p className="success-msg">{successMsg}</p>}

        <form onSubmit={handleAddComment}>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escribe un comentario..."
            required
          />
          <button type="submit">Publicar</button>
        </form>
      </div>
    </div>
  );
}
