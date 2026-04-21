import React, { useState } from 'react';

const ReviewItem = ({ review, onDelete }) => {
  const [helpful, setHelpful] = useState(review.helpful);
  const [unhelpful, setUnhelpful] = useState(review.unhelpful);
  const [voted, setVoted] = useState(null);

  const handleHelpful = () => {
    if (voted === 'helpful') {
      setHelpful(helpful - 1);
      setVoted(null);
    } else {
      if (voted === 'unhelpful') {
        setUnhelpful(unhelpful - 1);
      }
      setHelpful(helpful + 1);
      setVoted('helpful');
    }
  };

  const handleUnhelpful = () => {
    if (voted === 'unhelpful') {
      setUnhelpful(unhelpful - 1);
      setVoted(null);
    } else {
      if (voted === 'helpful') {
        setHelpful(helpful - 1);
      }
      setUnhelpful(unhelpful + 1);
      setVoted('unhelpful');
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const then = new Date(timestamp);
    const seconds = Math.floor((now - then) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' minutes ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' hours ago';
    if (seconds < 604800) return Math.floor(seconds / 86400) + ' days ago';
    return Math.floor(seconds / 604800) + ' weeks ago';
  };

  return (
    <div className="review-item">
      <div className="review-header">
        <div className="reviewer-info">
          <img 
            src={review.userAvatar} 
            alt={review.userName}
            className="reviewer-avatar"
          />
          <div className="reviewer-details">
            <div className="reviewer-name">{review.userName}</div>
            <div className="review-date">{getTimeAgo(review.timestamp)}</div>
          </div>
        </div>
        <div className="review-rating">
          {'⭐'.repeat(review.rating)}
        </div>
      </div>

      <h3 className="review-title">{review.title}</h3>
      <p className="review-body">{review.body}</p>

      <div className="review-actions">
        <span>Was this helpful?</span>
        <button 
          className={`helpful-btn ${voted === 'helpful' ? 'active' : ''}`}
          onClick={handleHelpful}
        >
          👍 {helpful}
        </button>
        <button 
          className={`helpful-btn ${voted === 'unhelpful' ? 'active' : ''}`}
          onClick={handleUnhelpful}
        >
          👎 {unhelpful}
        </button>
        {review.userName === 'You' && (
          <button 
            className="helpful-btn"
            onClick={() => onDelete(review.id)}
            style={{ color: '#e94560' }}
          >
            🗑️ Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewItem;