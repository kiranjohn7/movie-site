import React from "react";

const GenreFilter = ({ genreList, selectedGenre }) => {
  return (
    <select
      className="p-2 mb-4 bg-gray-700 text-white rounded bg-opacity-60 backdrop-blur-md border"
      onChange={(e) => selectedGenre(e.target.value)}
    >
      <option value="">All Genres</option>
      {genreList.map((genre) => {
        return (
          <option key={genre} value={genre.id}>
            {genre.name}
          </option>
        );
      })}
    </select>
  );
};

export default GenreFilter;
