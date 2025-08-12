import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        if (Array.isArray(popularMovies)) {
          setMovies(popularMovies);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("Error fetching popular movies:", error);
        setError("Failed to fetch popular movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;
    setLoading(true);
    try {
      const results = await searchMovies(searchQuery);
      setMovies(Array.isArray(results) ? results : []);
    } catch (error) {
      console.error("Error searching movies:", error);
      setError("Failed to search movies. Please try again later.");
    } finally {
      setLoading(false);
      setSearchQuery("");
    }
  };

  return (
    <div className="home-container">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {loading && <div className="loading">Loading...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && !error && (
        <div className="movies-grid">
          {movies.map((movie, index) => (
            <MovieCard
              movie={movie}
              key={movie.id ?? `movie-${index}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
