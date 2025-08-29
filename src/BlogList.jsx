// BlogList.jsx
import React from "react";

function BlogList({ posts, setSelectedPost }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "15px" }}>
        Blog Posts
      </h2>
      <ul style={{ padding: 0 }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{
              listStyle: "none",
              display: "flex",
              justifyContent: "center",
              marginBottom: "10px",
            }}
          >
            <button
              onClick={() => setSelectedPost(post)}
              style={{
                width: "80%",
                padding: "12px",
                backgroundColor: "#f8f9fa",
                border: "1px solid #ddd",
                borderRadius: "6px",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "16px",
                color: "#333",
                transition: "0.2s ease-in-out",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#e9ecef")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#f8f9fa")}
            >
              {post.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogList;
