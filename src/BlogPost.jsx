// BlogPost.jsx
import React from "react";

function BlogPost({ post, setSelectedPost }) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <button
        onClick={() => setSelectedPost(null)}
        style={{
          backgroundColor: "#007bff",
          color: "#fff",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "15px",
        }}
      >
        ⬅ Back to Posts
      </button>
      <h2 style={{ color: "#444", marginBottom: "10px" }}>{post.title}</h2>
      <p style={{ color: "#555", lineHeight: "1.6" }}>{post.body}</p>
    </div>
  );
}

export default BlogPost;
