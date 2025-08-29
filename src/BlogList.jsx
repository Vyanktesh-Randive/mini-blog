import React from 'react';

function BlogList({ posts, setSelectedPost }) {
  return (
    <div>
      <h2>Blog Posts</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <button onClick={() => setSelectedPost(post)}>
              {post.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogList;
