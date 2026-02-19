import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import MovieCard from "../components/MovieCard.jsx";

const API_KEY = "6c194556";

const CATEGORIES = ["Action", "Comedy", "Thriller", "Drama", "Sci-Fi", "Animation"];

const CATEGORY_QUERIES = {
  Action: "action",
  Comedy: "comedy",
  Thriller: "thriller",
  Drama: "drama",
  "Sci-Fi": "sci-fi",
  Animation: "animation",
};

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovies = async () => {
      setLoading(true);
      setError("");
      setMovies([]);

      const searchTerm = CATEGORY_QUERIES[selectedCategory] || "action";
      const allMovies = [];

      try {
        // Fetch multiple pages to get more movies per category
        for (let page = 1; page <= 3; page += 1) {
          const response = await axios.get("https://www.omdbapi.com/", {
            signal: controller.signal,
            params: {
              apikey: API_KEY,
              s: searchTerm,
              type: "movie",
              page,
            },
          });

          if (response.data.Response === "True" && Array.isArray(response.data.Search)) {
            allMovies.push(...response.data.Search);
            if (response.data.Search.length < 10) {
              break;
            }
          } else {
            if (page === 1) {
              setError(response.data.Error || "Failed to fetch movies.");
            }
            break;
          }
        }

        setMovies(allMovies);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Something went wrong while fetching movies.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      controller.abort();
    };
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-24 pb-10 max-w-6xl mx-auto px-4 sm:px-6">
        <section className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            {selectedCategory} Movies
          </h1>
          <p className="text-sm sm:text-base text-neutral-400">
            Browse curated categories of movies fetched from the OMDb API.
          </p>
        </section>

        <section className="mb-6 sm:mb-8">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border text-sm sm:text-base transition-colors duration-200 ${
                    isActive
                      ? "bg-netflixRed border-netflixRed text-white"
                      : "bg-neutral-900/70 border-neutral-700 text-neutral-200 hover:border-netflixRed hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="h-12 w-12 border-4 border-neutral-700 border-t-netflixRed rounded-full animate-spin" />
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-950/40 border border-red-900 text-red-200 rounded-lg px-4 py-3 text-sm sm:text-base">
            {error}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="text-neutral-400 text-center py-12">
            No movies found for this category.
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <section>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  title={movie.Title}
                  year={movie.Year}
                  poster={movie.Poster}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

