import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { theatres } from '../data';

export default function Payment({ booking, setBooking }) {
  const navigate = useNavigate();
  const [card, setCard] = useState('');
  const [name, setName] = useState(booking.name || '');
  const [email, setEmail] = useState(booking.email || '');
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setLoading(true);

    const selectedTheatre = theatres.find(t => t.id === booking.theatreId);
    const theatreName = selectedTheatre ? selectedTheatre.name : booking.theatreId;

    const payload = {
      movieId: booking.movieId,
      theatre: theatreName,
      showTime: booking.showTime,
      seats: booking.selectedSeats,
      pricePerSeat: booking.pricePerSeat,
      userName: name,
      email: email
    };

    try {
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to save booking');
      }

      const savedBooking = await response.json();
      console.log('Booking saved to MongoDB:', savedBooking);

      setBooking({ name, email, bookingId: savedBooking._id });
      navigate('/confirmation');
    } catch (err) {
      console.error(err);
      alert('Error saving booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!booking.selectedSeats.length) {
    return <div className="card"><p className="alert">Select seats first.</p></div>;
  }

  return (
    <div>
      <h2 className="section-title">Payment</h2>
      <div className="card">
        <form onSubmit={submit}>
          <div className="input-group">
            <label>Name</label>
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter full name" />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" />
          </div>
          <div className="input-group">
            <label>Card Number</label>
            <input required value={card} onChange={e => setCard(e.target.value)} placeholder="0000 0000 0000 0000" />
          </div>
          <button className="cta-btn" type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Pay & Confirm'}
          </button>
        </form>
      </div>
    </div>
  );
}

