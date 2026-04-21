import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import MovieGrid from './components/MovieGrid';
import MovieDetail from './components/MovieDetail';
import Watchlist from './components/Watchlist';
import Footer from './components/Footer';
import { moviesData } from './data/movies';

function App() {
  // State for navigation
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  // State for search and filter
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [minRating, setMinRating] = useState(0);

  // State for watchlist
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // Filter and search logic
  const filteredMovies = moviesData.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = !selectedGenre || movie.genre.includes(selectedGenre);
    const matchesYear = !selectedYear || movie.releaseYear === parseInt(selectedYear);
    const averageRating = (movie.imdbRating + movie.rottenTomatoesScore / 10) / 2;
    const matchesRating = averageRating >= minRating;

    return matchesSearch && matchesGenre && matchesYear && matchesRating;
  });

  // Get selected movie
  const selectedMovie = moviesData.find(m => m.id === selectedMovieId);

  // Handle watchlist toggle
  const handleWatchlistToggle = (movieId) => {
    setWatchlist(prev => 
      prev.includes(movieId)
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  // Handle view movie details
  const handleViewMovie = (movieId) => {
    setSelectedMovieId(movieId);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  // Handle back to home
  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedMovieId(null);
    window.scrollTo(0, 0);
  };

  // Handle watchlist page
  const handleWatchlistClick = () => {
    setCurrentPage('watchlist');
    window.scrollTo(0, 0);
  };

  // Handle back from watchlist
  const handleBackFromWatchlist = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  // Reset filters
  const handleResetFilter = () => {
    setSelectedGenre('');
    setSelectedYear('');
    setMinRating(0);
  };

  return (
    <div className="App">
      <Header 
        watchlistCount={watchlist.length}
        onWatchlistClick={handleWatchlistClick}
        currentPage={currentPage}
      />

      <main>
        {currentPage === 'home' && (
          <>
            <h2>🎬 Discover Movies</h2>
            
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onFilterClick={() => setShowFilter(!showFilter)}
              showFilter={showFilter}
            />

            <FilterPanel
              showFilter={showFilter}
              selectedGenre={selectedGenre}
              selectedYear={selectedYear}
              minRating={minRating}
              onGenreChange={setSelectedGenre}
              onYearChange={setSelectedYear}
              onRatingChange={setMinRating}
              onApplyFilter={() => setShowFilter(false)}
              onResetFilter={handleResetFilter}
              movies={moviesData}
            />

            <MovieGrid
              movies={filteredMovies}
              watchlist={watchlist}
              onViewClick={handleViewMovie}
              onWatchlistClick={handleWatchlistToggle}
            />
          </>
        )}

        {currentPage === 'detail' && selectedMovie && (
          <MovieDetail
            movie={selectedMovie}
            isInWatchlist={watchlist.includes(selectedMovie.id)}
            onWatchlistClick={handleWatchlistToggle}
            onBack={handleBackToHome}
          />
        )}

        {currentPage === 'watchlist' && (
          <Watchlist
            movies={moviesData}
            watchlist={watchlist}
            onViewClick={handleViewMovie}
            onWatchlistClick={handleWatchlistToggle}
            onBack={handleBackFromWatchlist}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;