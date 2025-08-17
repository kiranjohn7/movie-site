import { useState, createContext, useEffect } from "react";

export const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [genreList , setGenreList] = useState([]);

  useEffect(() => {
      let url = `https://api.themoviedb.org/3/genre/movie/list?api_key=9fcc2d1a2b5393771b47604c2200cfdd`;
  
      fetch(url)
        .then((res) => res.json())
        .then((data) => setGenreList(data.genres || []));
    }, []);

  const toggleWatchList = (movie) => {
    const index = watchlist.findIndex((m) => m.id === movie.id);
    if (index === -1) {
      setWatchlist([...watchlist, movie]);
    } else {
      setWatchlist([
        ...watchlist.slice(0, index),
        ...watchlist.slice(index + 1),
      ]);
    }
  };
  return (
    <WatchListContext.Provider value={{ watchlist, toggleWatchList, genreList }}>
      {children}
    </WatchListContext.Provider>
  );
};

