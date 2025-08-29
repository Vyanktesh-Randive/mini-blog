import React from 'react';

function BlogPost({ post, setSelectedPost }) {
  return (
    <div>
      <button onClick={() => setSelectedPost(null)}>Back to Posts</button>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}

export default BlogPost;
