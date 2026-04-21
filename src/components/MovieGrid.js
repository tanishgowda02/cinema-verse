import React from 'react';
import MovieCard from './MovieCard';

const MovieGrid = ({ 
  movies, 
  watchlist, 
  onViewClick, 
  onWatchlistClick 
}) => {
  if (movies.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px 20px',
        color: '#aaa'
      }}>
        <p style={{ fontSize: '18px' }}>No movies found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isInWatchlist={watchlist.includes(movie.id)}
          onViewClick={onViewClick}
          onWatchlistClick={onWatchlistClick}
        />
      ))}
    </div>
  );
};

export default MovieGrid;