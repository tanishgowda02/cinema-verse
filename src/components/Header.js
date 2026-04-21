import React from 'react';

const Header = ({ watchlistCount, onWatchlistClick, currentPage }) => {
  return (
    <header>
      <h1>CinemaVerse</h1>
      <div className="nav-buttons">
        {currentPage === 'detail' && (
          <button 
            className="nav-btn"
            onClick={() => window.location.reload()}
          >
            ← Back to Home
          </button>
        )}
        <button 
          className="nav-btn"
          onClick={onWatchlistClick}
        >
          Watchlist ({watchlistCount})
        </button>
      </div>
    </header>
  );
};

export default Header;