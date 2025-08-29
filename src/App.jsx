// App.jsx
import React, { useState, useEffect } from "react";
import BlogList from "./BlogList";
import BlogPost from "./BlogPost";
import Search from "./Search";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#333",
        }}
      >
        Mini Blog
      </h1>
      <Search setSearchTerm={setSearchTerm} />
      {!selectedPost ? (
        <BlogList posts={filteredPosts} setSelectedPost={setSelectedPost} />
      ) : (
        <BlogPost post={selectedPost} setSelectedPost={setSelectedPost} />
      )}
    </div>
  );
}

export default App;
