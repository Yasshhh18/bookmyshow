import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function TheatreSelection({ movies, theatres, booking, setBooking }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find(m => m.id === id);
  if (!movie) return <div className="card"><h2>Movie not found</h2></div>;

  const chooseShow = (theatreId, showTime) => {
    setBooking({ theatreId, showTime });
    navigate(`/seats/${theatreId}/${encodeURIComponent(showTime)}`);
  };

  return (
    <div>
      <h2 className="section-title">Select Theatre for {movie.title}</h2>
      <div className="card">
        <ul className="theatre-list">
          {theatres.map(theatre => (
            <li key={theatre.id}>
              <div>
                <strong>{theatre.name}</strong>
                <div className="movie-meta">{theatre.shows.join(' • ')}</div>
              </div>
              <div className="shows-list">
                {theatre.shows.map(show => (
                  <button key={show} className="button" style={{ margin: '0 0.3rem 0.25rem 0' }} onClick={() => chooseShow(theatre.id, show)}>{show}</button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
