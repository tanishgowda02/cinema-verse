import React from 'react';
import ReviewItem from './ReviewItem';

const ReviewList = ({ reviews, onDeleteReview }) => {
  if (reviews.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px 20px',
        color: '#aaa'
      }}>
        <p>No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  return (
    <div className="review-list">
      {reviews.map(review => (
        <ReviewItem 
          key={review.id} 
          review={review}
          onDeleteReview={onDeleteReview}
        />
      ))}
    </div>
  );
};

export default ReviewList;