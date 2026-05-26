import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function Details({ movies, setBooking }) {
  const { id } = useParams();
  const movie = movies.find(m => m.id === id);
  const navigate = useNavigate();

  if (!movie) return <div className="card"><h2>Movie not found</h2></div>;

  const onProceed = () => {
    setBooking({ movieId: movie.id });
    navigate(`/theatre/${movie.id}`);
  };

  return (
    <div>
      <h2 className="section-title">{movie.title}</h2>
      <div className="movie-details">
        <div className="card">
          <h3>Synopsis</h3>
          <p>{movie.synopsis}</p>
          <p className="movie-meta">Genre: {movie.genre}</p>
          <p className="movie-meta">Runtime: {movie.runtime}</p>
          <p className="movie-meta">IMDB: ⭐ {movie.rating}</p>
          <button className="button" onClick={onProceed}>Select Theatre</button>
        </div>
        <div className="card">
          <iframe title="trailer" src={movie.trailer} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  );
}
