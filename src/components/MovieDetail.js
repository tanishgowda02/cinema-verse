import React, { useState } from 'react';
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';
import { reviewsData } from '../data/reviews';

const MovieDetail = ({ movie, isInWatchlist, onWatchlistClick, onBack }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviews, setReviews] = useState(reviewsData.filter(r => r.movieId === movie.id));

  const averageRating = (movie.imdbRating + movie.rottenTomatoesScore / 10) / 2;

  const handleAddReview = (newReview) => {
    const review = {
      id: reviews.length + 1,
      movieId: movie.id,
      ...newReview,
      timestamp: new Date().toISOString(),
      helpful: 0,
      unhelpful: 0
    };
    setReviews([review, ...reviews]);
    setShowReviewForm(false);
  };

  const handleDeleteReview = (reviewId) => {
    setReviews(reviews.filter(r => r.id !== reviewId));
  };

  const formatCurrency = (num) => {
    return '$' + (num / 1000000).toFixed(0) + 'M';
  };

  return (
    /* --- WRAPPER START --- */
    <div className="movie-detail-container">
      
      {/* 1. THE BACKDROP IMAGE */}
      <div 
        className="movie-backdrop" 
        style={{ backgroundImage: `url(${movie.backdropUrl})` }}
      ></div>

      <button className="back-btn" onClick={onBack}>
        ← Back to Movies
      </button>

      <div className="movie-detail">
        <div className="detail-header">
          <img 
            src={movie.posterUrl} 
            alt={movie.title}
            className="detail-poster"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
            }}
          />
          
          <div className="detail-info">
            <h1>{movie.title}</h1>
            
            <div className="detail-meta">
              <div className="meta-item">
                <span className="meta-label">Release Date</span>
                <span className="meta-value">{new Date(movie.releaseDate).toLocaleDateString()}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Director</span>
                <span className="meta-value">{movie.director}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Runtime</span>
                <span className="meta-value">{movie.runtime} minutes</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Genre</span>
                <span className="meta-value">{movie.genre.join(', ')}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Budget</span>
                <span className="meta-value">{formatCurrency(movie.budget)}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Box Office</span>
                <span className="meta-value">{formatCurrency(movie.boxOffice)}</span>
              </div>
            </div>

            <div className="detail-rating">
              <span>⭐ {averageRating.toFixed(1)}/10</span>
            </div>

            <p className="detail-synopsis">{movie.synopsis}</p>

            <div className="detail-buttons">
              <button 
                className="btn-primary"
                onClick={() => onWatchlistClick(movie.id)}
              >
                {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </button>
              <button className="btn-secondary">
                Share
              </button>
            </div>
          </div>
        </div>

        <div className="reviews-section">
          <div className="reviews-header">
            <h2>💬 User Reviews ({reviews.length})</h2>
            <button 
              className="btn-primary"
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              {showReviewForm ? '✕ Cancel' : '✏️ Write Review'}
            </button>
          </div>

          {showReviewForm && (
            <ReviewForm onSubmit={handleAddReview} />
          )}

          <ReviewList 
            reviews={reviews}
            onDeleteReview={handleDeleteReview}
          />
        </div>
      </div>
    </div> /* --- WRAPPER END --- */
  );
};

export default MovieDetail;