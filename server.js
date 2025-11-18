/**
 * server.js
 * Movie Collection Display API
 *
 * - Serves static files from /public
 * - Exposes three GET endpoints:
 *   GET /movies         -> returns all movies
 *   GET /movies/classics-> returns only classic movies (isClassic: true)
 *   GET /movies/genres  -> returns unique genres with movie counts
 *
 * Run: node server.js
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory movie data (at least 6 movies, 3+ genres, classics & recent)
const movies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    genre: "Drama",
    releaseYear: 1994,
    isClassic: true,
    director: "Frank Darabont"
  },
  {
    id: 2,
    title: "Inception",
    genre: "Sci-Fi",
    releaseYear: 2010,
    isClassic: false,
    director: "Christopher Nolan"
  },
  {
    id: 3,
    title: "The Dark Knight",
    genre: "Action",
    releaseYear: 2008,
    isClassic: false,
    director: "Christopher Nolan"
  },
  {
    id: 4,
    title: "Pulp Fiction",
    genre: "Crime",
    releaseYear: 1994,
    isClassic: true,
    director: "Quentin Tarantino"
  },
  {
    id: 5,
    title: "Back to the Future",
    genre: "Sci-Fi",
    releaseYear: 1985,
    isClassic: true,
    director: "Robert Zemeckis"
  },
  {
    id: 6,
    title: "Superbad",
    genre: "Comedy",
    releaseYear: 2007,
    isClassic: false,
    director: "Greg Mottola"
  }
];

// Middleware to serve static files from public folder (index.html at root)
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint 1: GET /movies -> return all movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// Endpoint 2: GET /movies/classics -> only movies where isClassic === true
app.get('/movies/classics', (req, res) => {
  const classics = movies.filter(m => m.isClassic === true);
  res.json(classics);
});

// Endpoint 3: GET /movies/genres -> unique genres with movie counts
app.get('/movies/genres', (req, res) => {
  // Use reduce to count movies per genre
  const genreCounts = movies.reduce((acc, movie) => {
    const genre = movie.genre;
    if (!acc[genre]) acc[genre] = 0;
    acc[genre]++;
    return acc;
  }, {});

  // Transform into array of objects
  const genres = Object.keys(genreCounts).map(name => ({
    name,
    movieCount: genreCounts[name]
  }));

  res.json({ genres });
});

// Start server
app.listen(PORT, () => {
  console.log(`Movie Collection API server running at http://localhost:${PORT}`);
});
