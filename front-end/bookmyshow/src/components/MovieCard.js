import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-meta">{movie.genre} • {movie.runtime} • ⭐ {movie.rating}</p>
        <button className="button" onClick={() => navigate(`/movie/${movie.id}`)}>View Details</button>
      </div>
    </div>
  );
}
