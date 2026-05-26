import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function BookingSummary({ booking, movie, setBooking }) {
  const navigate = useNavigate();
  if (!movie || !booking.theatreId || !booking.selectedSeats.length) {
    return <div className="card"><p className="alert">Booking data incomplete—please start from the movie page.</p></div>;
  }

  const theatreName = booking.theatreId;
  const total = booking.selectedSeats.length * booking.pricePerSeat;

  const onProceed = () => {
    navigate('/payment');
  };

  return (
    <div>
      <h2 className="section-title">Booking Summary</h2>
      <div className="card">
        <div className="summary-item"><strong>Movie</strong><span>{movie.title}</span></div>
        <div className="summary-item"><strong>Theatre</strong><span>{theatreName}</span></div>
        <div className="summary-item"><strong>Show Time</strong><span>{booking.showTime}</span></div>
        <div className="summary-item"><strong>Seats</strong><span>{booking.selectedSeats.join(', ')}</span></div>
        <div className="summary-item"><strong>Amount</strong><span>₹{total}</span></div>
        <button className="cta-btn" onClick={onProceed}>Proceed to Payment</button>
      </div>
    </div>
  );
}
