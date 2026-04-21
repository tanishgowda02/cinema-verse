import React from 'react';

const FilterPanel = ({ 
  showFilter, 
  selectedGenre, 
  selectedYear, 
  minRating,
  onGenreChange, 
  onYearChange, 
  onRatingChange,
  onApplyFilter,
  onResetFilter,
  movies
}) => {
  // Get unique genres and years from movies
  const allGenres = [...new Set(movies.flatMap(m => m.genre))].sort();
  const allYears = [...new Set(movies.map(m => m.releaseYear))].sort((a, b) => b - a);

  return (
    <div className={`filter-panel ${showFilter ? 'show' : ''}`}>
      <div className="filter-group">
        <label>Genre</label>
        <select 
          value={selectedGenre} 
          onChange={(e) => onGenreChange(e.target.value)}
        >
          <option value="">All Genres</option>
          {allGenres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Release Year</label>
        <select 
          value={selectedYear} 
          onChange={(e) => onYearChange(e.target.value)}
        >
          <option value="">All Years</option>
          {allYears.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Minimum Rating: {minRating.toFixed(1)}</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
        />
      </div>

      <div className="filter-buttons">
        <button className="btn-reset" onClick={onResetFilter}>
          Reset Filters
        </button>
        <button className="btn-apply" onClick={onApplyFilter}>
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;