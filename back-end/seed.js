require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookmyshow';

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  runtime: String,
  rating: String,
  poster: String,
  trailer: String,
  synopsis: String
}, { timestamps: true });

const Movie = mongoose.model('Movie', movieSchema);

const seedMovies = [
  {
    title: 'Interstellar',
    genre: 'Sci-Fi',
    runtime: '2h 49m',
    rating: '8.6',
    poster: 'https://i.ibb.co/WtFhHkh/interstellar.jpg',
    trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    synopsis: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.'
  },
  {
    title: 'Inception',
    genre: 'Action',
    runtime: '2h 28m',
    rating: '8.8',
    poster: 'https://i.ibb.co/LYQ99DX/inception.jpg',
    trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
    synopsis: 'A thief who steals corporate secrets through use of dream-sharing technology is tasked with planting an idea into the mind of a CEO.'
  },
  {
    title: 'Parasite',
    genre: 'Thriller',
    runtime: '2h 12m',
    rating: '8.6',
    poster: 'https://i.ibb.co/9yK0pRt/parasite.jpg',
    trailer: 'https://www.youtube.com/embed/5xH0HfJHsaY',
    synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.'
  },
  {
    title: 'The Dark Knight',
    genre: 'Drama',
    runtime: '2h 32m',
    rating: '9.0',
    poster: 'https://i.ibb.co/k9sfbjk/darkknight.jpg',
    trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    synopsis: 'Batman sets out to dismantle the remaining criminal organizations that plague Gotham, but an anarchic mastermind known as the Joker emerges.'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing movies
    await Movie.deleteMany({});
    console.log('Cleared existing movies.');

    // Insert new movies
    await Movie.insertMany(seedMovies);
    console.log('Seeded database with initial movies!');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
  }
}

seed();
