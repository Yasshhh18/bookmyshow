require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookmyshow';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => { console.error('MongoDB connection error:', err); process.exit(1); });

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  runtime: String,
  rating: String,
  poster: String,
  trailer: String,
  synopsis: String
}, { timestamps: true });

const bookingSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  theatre: String,
  showTime: String,
  seats: [String],
  pricePerSeat: Number,
  totalPrice: Number,
  userName: String,
  email: String,
  createdAt: { type: Date, default: Date.now }
});

const Movie = mongoose.model('Movie', movieSchema);
const Booking = mongoose.model('Booking', bookingSchema);

app.get('/api/movies', async (req, res) => {
  const list = await Movie.find().sort({ createdAt: -1 });
  res.json(list);
});

app.post('/api/movies', async (req, res) => {
  const movie = new Movie(req.body);
  await movie.save();
  res.status(201).json(movie);
});

app.post('/api/bookings', async (req, res) => {
  const { movieId, theatre, showTime, seats, pricePerSeat, userName, email } = req.body;
  const totalPrice = seats.length * pricePerSeat;
  const booking = new Booking({ movieId, theatre, showTime, seats, pricePerSeat, totalPrice, userName, email });
  await booking.save();
  res.status(201).json(booking);
});

app.get('/api/bookings/:id', async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('movieId');
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  res.json(booking);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
