import React from 'react';

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  onFilterClick,
  showFilter 
}) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search movies by title..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <button 
        className="filter-btn"
        onClick={onFilterClick}
      >
        {showFilter ? '✕ Hide Filters' : 'Show Filters'}
      </button>
    </div>
  );
};

export default SearchBar;