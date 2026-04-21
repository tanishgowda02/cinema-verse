import React from 'react';
import MovieCard from './MovieCard';

const Watchlist = ({ 
  movies, 
  watchlist, 
  onViewClick, 
  onWatchlistClick,
  onBack
}) => {
  const watchlistMovies = movies.filter(m => watchlist.includes(m.id));

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        ← Back to Movies
      </button>

      <h2>📌 My Watchlist ({watchlistMovies.length} movies)</h2>

      {watchlistMovies.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px',
          color: '#aaa'
        }}>
          <p style={{ fontSize: '18px' }}>Your watchlist is empty.</p>
          <p>Add movies from the home page to get started!</p>
        </div>
      ) : (
        <div className="movies-grid">
          {watchlistMovies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isInWatchlist={true}
              onViewClick={onViewClick}
              onWatchlistClick={onWatchlistClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;