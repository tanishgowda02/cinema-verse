import React from 'react';

const MovieCard = ({ 
  movie, 
  isInWatchlist, 
  onViewClick, 
  onWatchlistClick 
}) => {
  const averageRating = (movie.imdbRating + movie.rottenTomatoesScore / 10) / 2;

  return (
    <div className="movie-card">
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        className="movie-poster"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
        }}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-meta">{movie.releaseYear} | {movie.runtime} min</p>
        <div className="movie-rating">
          <span>⭐ {averageRating.toFixed(1)}/10</span>
        </div>
        <div className="movie-genres">
          {movie.genre.slice(0, 2).map((g, idx) => (
            <span key={idx} className="genre-tag">{g}</span>
          ))}
        </div>
        <div className="card-buttons">
          <button 
            className="btn-view"
            onClick={() => onViewClick(movie.id)}
          >
            View Details
          </button>
          <button 
            className={`btn-watchlist ${isInWatchlist ? 'active' : ''}`}
            onClick={() => onWatchlistClick(movie.id)}
          >
            {isInWatchlist ? '✓ Added' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;