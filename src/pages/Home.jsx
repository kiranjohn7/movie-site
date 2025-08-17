import MovieCard from "../components/MovieCard";
import { useEffect, useState } from "react";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let url = `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=9fcc2d1a2b5393771b47604c2200cfdd`;

    if (search) {
      url = `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=9fcc2d1a2b5393771b47604c2200cfdd`;
    }
    fetch(url)
      .then((res) => res.json())
      .then((data) => setMovies(data.results));
  }, [page, search]);
  return (
    <div className="p-4 pt-16">
      <input
        type="text"
        placeholder="Search movies..."
        className="z-10 p-2 border w-3/4 md:w-1/2 rounded border-gray-700 bg-gray-900 text-white opacity-60 backdrop-blur-md fixed top-16 left-1/2 transform -translate-x-1/2"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {movies.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
      <div className="pagination-container flex justify-between mt-8">
        <button
          disabled={page === 1}
          className="p-2 bg-gray-700 text-white rounded"
          onClick={() => setPage((prev) => prev - 1)}
        >
          Previous
        </button>
        <button
          className="p-2 bg-gray-700 text-white rounded"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
