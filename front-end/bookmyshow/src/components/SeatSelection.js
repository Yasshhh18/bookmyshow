import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
const cols = 10;

export default function SeatSelection({ theatres, booking, setBooking }) {
  const { id, show } = useParams();
  const navigate = useNavigate();
  const selectedTheatre = theatres.find(t => t.id === id);
  const decodedShow = decodeURIComponent(show);

  const [selectedSeats, setSelectedSeats] = useState(booking.selectedSeats || []);

  const occupied = useMemo(() => ["A3", "B5", "C7", "D2", "E9", "F1"], []);

  const toggleSeat = seat => {
    if (occupied.includes(seat)) return;
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(prev => prev.filter(s => s !== seat));
    } else {
      setSelectedSeats(prev => [...prev, seat]);
    }
  };

  const proceed = () => {
    setBooking({ selectedSeats });
    navigate('/summary');
  };

  const total = selectedSeats.length * booking.pricePerSeat;

  return (
    <div>
      <h2 className="section-title">Select Seats - {selectedTheatre?.name || 'Unknown Theatre'}</h2>
      <div className="card">
        <p><strong>Movie:</strong> {booking.movieId}</p>
        <p><strong>Show:</strong> {decodedShow}</p>
        <div className="seat-grid">
          {rows.flatMap(row => Array.from({ length: cols }).map((_, i) => {
            const label = `${row}${i + 1}`;
            const isOccupied = occupied.includes(label);
            const isSelected = selectedSeats.includes(label);
            return (
              <div key={label} className={`seat ${isSelected ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`} onClick={() => !isOccupied && toggleSeat(label)}>
                <span className="seat-label">{label}</span>
              </div>
            );
          }))}
        </div>
        <div className="step-box">
          <p>{selectedSeats.length} seats selected • ₹{total}</p>
          <button className="cta-btn" disabled={!selectedSeats.length} onClick={proceed}>Continue to Summary</button>
        </div>
      </div>
    </div>
  );
}
