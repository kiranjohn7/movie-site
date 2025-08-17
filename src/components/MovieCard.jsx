import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useContext } from "react";
import { WatchListContext } from "../hooks/WatchListContext";

const MovieCard = ({ movie }) => {
    const {toggleWatchList , watchlist} = useContext(WatchListContext)

    const isWatchListed = watchlist.some((m) => m.id === movie.id)
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md text-white relative">
      <img
        className="w-full h-80 object-contain rounded-sm"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt=""
      />
      <h3 className="text-lg font-bold mt-4">{movie.title}</h3>
      <p className="text-sm text-gray-400">{movie.release_date}</p>
      <button
        className="absolute top-4 right-4 text-red-500 text-xl"
        onClick={() => toggleWatchList(movie)}
      >
        {isWatchListed ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
};

export default MovieCard;
