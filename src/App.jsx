import React, { useState, useEffect } from 'react';
import BlogList from './BlogList';
import BlogPost from './BlogPost';
import Search from './Search';

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch blog posts using useEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => setPosts(data));
  }, []);

  // Filter posts by title
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Mini Blog</h1>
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
