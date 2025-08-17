import { useContext, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import MovieCard from "../components/MovieCard";
import { WatchListContext } from "../hooks/WatchListContext";
const WatchList = () => {
  const { watchlist, genreList } = useContext(WatchListContext);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredWatchlist = watchlist
    .filter((movie) => {
      return movie.title.toLowerCase().includes(search.toLowerCase());
    })
    .filter((movie) => {
      return !selectedGenre || movie.genre_ids.includes(Number(selectedGenre));
    });
  return (
    <div className="p-4 pt-16">
      <input
        type="text"
        placeholder="Search movies..."
        className="z-10 p-2 border w-3/4 md:w-1/2 rounded border-gray-700 bg-gray-900 text-white opacity-60 backdrop-blur-md fixed top-16 left-1/2 transform -translate-x-1/2"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="mt-16 flex justify-center">
        <GenreFilter genreList={genreList} selectedGenre={setSelectedGenre} />
      </div>

      <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {filteredWatchlist.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
};

export default WatchList;
