import React from 'react';
import MovieCarousel from './MovieCarousel';
import MovieCard from './MovieCard';

export default function Home({ movies, search }) {
  const filtered = movies.filter(movie => movie.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 className="section-title">Now Showing</h2>
      <MovieCarousel movies={filtered.length ? filtered : movies} />
      <h2 className="section-title">All Movies</h2>
      <div className="movie-grid">
        {(filtered.length ? filtered : movies).map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
}
