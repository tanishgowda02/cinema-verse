import React, { useState } from 'react';

const ReviewForm = ({ onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert('Please fill in all fields');
      return;
    }

    onSubmit({
      userName: 'You',
      userAvatar: 'https://i.pravatar.cc/150?img=33',
      rating,
      title,
      body
    });

    setRating(5);
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '30px', marginTop: '20px' }}>
      <div className="form-group">
        <label>Your Rating</label>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              className={`star ${star <= rating ? 'active' : ''}`}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Review Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Summarize your review in a few words..."
          maxLength="100"
        />
      </div>

      <div className="form-group">
        <label>Your Review</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your thoughts about this movie..."
          rows="5"
          maxLength="1000"
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          Submit Review
        </button>
      </div>
    </form>
  );
};

export default ReviewForm;