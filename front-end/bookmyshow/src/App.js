import React, { useMemo, useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { theatres } from './data';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Details from './components/Details';
import TheatreSelection from './components/TheatreSelection';
import SeatSelection from './components/SeatSelection';
import BookingSummary from './components/BookingSummary';
import Payment from './components/Payment';
import Confirmation from './components/Confirmation';

function App() {
  const [location, setLocation] = useState('Mumbai');
  const [search, setSearch] = useState('');
  const [moviesList, setMoviesList] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(true);

  const [booking, setBooking] = useState({
    movieId: null,
    theatreId: null,
    showTime: null,
    selectedSeats: [],
    pricePerSeat: 160,
    name: '',
    email: '',
    bookingId: null
  });

  useEffect(() => {
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/movies`)
      .then(res => res.json())
      .then(data => {
        // Map MongoDB _id to id so we don't break existing navigation/lookup logic
        const formatted = data.map(m => ({ ...m, id: m._id }));
        setMoviesList(formatted);
        setLoadingMovies(false);
      })
      .catch(err => {
        console.error('Error fetching movies:', err);
        setLoadingMovies(false);
      });
  }, []);

  const foundMovie = useMemo(() => moviesList.find(m => m.id === booking.movieId), [booking.movieId, moviesList]);

  const saveBooking = updates => setBooking(prev => ({ ...prev, ...updates }));

  if (loadingMovies) {
    return (
      <div className="app-header">
        <Navbar location={location} setLocation={setLocation} search={search} setSearch={setSearch} />
        <div className="container" style={{ textAlign: 'center', marginTop: '5rem', color: '#fff' }}>
          <h3>Loading movie database...</h3>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-header">
        <Navbar location={location} setLocation={setLocation} search={search} setSearch={setSearch} />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home movies={moviesList} search={search} setSearch={setSearch} />} />
            <Route path="/movie/:id" element={<Details movies={moviesList} setBooking={saveBooking} />} />
            <Route path="/theatre/:id" element={<TheatreSelection movies={moviesList} theatres={theatres} booking={booking} setBooking={saveBooking} />} />
            <Route path="/seats/:id/:show" element={<SeatSelection theatres={theatres} booking={booking} setBooking={saveBooking} />} />
            <Route path="/summary" element={<BookingSummary booking={booking} movie={foundMovie} setBooking={saveBooking} />} />
            <Route path="/payment" element={<Payment booking={booking} setBooking={saveBooking} />} />
            <Route path="/confirmation" element={<Confirmation booking={booking} movie={foundMovie} theatre={theatres.find(t => t.id === booking.theatreId)} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

