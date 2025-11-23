// src/components/PostCard.tsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/PostCard.css";

type Props = {
  id: number | string;
  description: string;
  images?: string[];
  tags?: string[];
  comments?: any[];
};

export const PostCard: React.FC<Props> = ({
  id,
  description,
  images = [],
  tags = [],
  comments = [],
}) => {
  return (
    <div className="post-card">
      {/* Imagen (si existe) */}
      {images.length > 0 && (
        <img className="post-img" src={images[0]} alt="Post" />
      )}

      <div className="post-content">
        <p className="post-description">{description}</p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="post-tags">
            {tags.map((t, i) => (
              <span key={i} className="tag">{t}</span>
            ))}
          </div>
        )}

        {/* Info extra */}
        <div className="post-footer">
          <span className="comments-count">
            💬 {comments.length} comentarios
          </span>

          <Link to={`/post/${id}`} className="btn-more">
            Ver más →
          </Link>
        </div>
      </div>
    </div>
  );
};
