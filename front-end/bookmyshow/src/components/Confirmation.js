import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function Confirmation({ booking, movie, theatre }) {
  if (!booking.selectedSeats.length || !booking.name) {
    return <div className="card"><p className="alert">Booking not complete. Please finish the payment flow.</p></div>;
  }

  const ticketId = booking.bookingId || `BMS-${Date.now()}`;
  const qrPayload = JSON.stringify({ ticketId, movie: movie?.title, show: booking.showTime, seats: booking.selectedSeats });

  return (
    <div className="conf-card">
      <h2>Booking Confirmed!</h2>
      <p>Thank you, {booking.name}. Your ticket is confirmed.</p>
      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="summary-item"><strong>Booking ID: </strong><span>{ticketId}</span></div>
        <div className="summary-item"><strong>Movie: </strong><span>{movie?.title}</span></div>
        <div className="summary-item"><strong>Theatre: </strong><span>{theatre?.name || booking.theatreId}</span></div>
        <div className="summary-item"><strong>Show: </strong><span>{booking.showTime}</span></div>
        <div className="summary-item"><strong>Seats: </strong><span>{booking.selectedSeats.join(', ')}</span></div>
      </div>

      <div className="qr-container">
        <QRCodeSVG value={qrPayload} size={190} />
      </div>
      <p>Scan this code at the theatre counter.</p>
    </div>
  );
}
