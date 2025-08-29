import React from 'react';

function Search({ setSearchTerm }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default Search;
