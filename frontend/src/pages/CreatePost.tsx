import { useContext, useState, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

interface Tag {
  id: number;
  name: string;
}

export default function CreatePost() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<number[]>([]);
  const [imageUrls, setImageUrls] = useState([""]);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!user) {
    return <p>No</p>;
  }

  // Traer etiquetas desde API
  useEffect(() => {
    const loadTags = async () => {
      const res = await fetch("http://localhost:3000/tags");
      const data = await res.json();
      setTags(data);
    };
    loadTags();
  }, []);

  const handleAddImageField = () => {
    setImageUrls([...imageUrls, ""]);
  };

  const handleImageChange = (index: number, value: string) => {
    const copy = [...imageUrls];
    copy[index] = value;
    setImageUrls(copy);
  };

  const handleTagSelect = (tagId: number) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter((id) => id !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!description.trim()) {
      setErrorMsg("La descripción es obligatoria.");
      return;
    }

    setErrorMsg("");
    setSuccessMsg("");

    try {
      // 1) Crear post
      const resPost = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          userId: user.id,
          tags: selectedTags,
        }),
      });

      if (!resPost.ok) {
        setErrorMsg("No se pudo crear la publicación.");
        return;
      }

      const newPost = await resPost.json();

      // 2) Crear imágenes asociadas
      for (const url of imageUrls) {
        if (url.trim() !== "") {
          await fetch("http://localhost:3000/postimages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              url,
              postId: newPost.id,
            }),
          });
        }
      }

      setSuccessMsg("Publicación creada con éxito ✔");
      setTimeout(() => navigate("/profile"), 800);

    } catch (error) {
      setErrorMsg("Error inesperado al crear la publicación.");
    }
  };

  return (
    <div className="create-post-container">
      <h2>Crear nueva publicación</h2>

      {errorMsg && <p className="error-msg">{errorMsg}</p>}
      {successMsg && <p className="success-msg">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="create-post-form">
        
        {/* DESCRIPCIÓN */}
        <label>Descripción *</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="¿Qué querés publicar?"
          required
        />

        {/* TAGS */}
        <label>Etiquetas</label>
        <div className="tags-grid">
          {tags.map((tag) => (
            <button
              key={tag.id}
              type="button"
              className={`tag-btn ${
                selectedTags.includes(tag.id) ? "tag-selected" : ""
              }`}
              onClick={() => handleTagSelect(tag.id)}
            >
              {tag.name}
            </button>
          ))}
        </div>

        {/* IMÁGENES */}
        <label>URLs de imágenes (opcional)</label>

        {imageUrls.map((url, i) => (
          <div key={i} className="img-field">
            <input
              type="text"
              placeholder="https://..."
              value={url}
              onChange={(e) => handleImageChange(i, e.target.value)}
            />

            {url.trim() !== "" && (
              <img className="preview-image" src={url} alt="preview" />
            )}
          </div>
        ))}

        <button type="button" onClick={handleAddImageField} className="add-img-btn">
          + Agregar otra imagen
        </button>

        <button type="submit" className="submit-btn">Publicar</button>
      </form>
    </div>
  );
}
