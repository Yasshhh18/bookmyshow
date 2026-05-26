import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MovieCarousel({ movies }) {
  const navigate = useNavigate();
  const top = movies.slice(0, 4);

  return (
    <div className="carousel">
      {top.map(movie => (
        <div className="carousel-item" key={movie.id}>
          <img src={movie.poster} alt={movie.title} />
          <div className="movie-info">
            <h4>{movie.title}</h4>
            <small>{movie.genre} • ⭐ {movie.rating}</small>
            <div className="btn-group">
              <button className="button" onClick={() => navigate(`/movie/${movie.id}`)}>Book Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
