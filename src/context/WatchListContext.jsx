import { createContext, useState, useEffect } from "react";

export const WatchListContext = createContext();
export const WatchListProvider = ({ children }) => {
  const [watchlist, setwatchlist] = useState([]);
  const [genre, setgenre] = useState([]);
  useEffect(() => {
    let url = `https://api.themoviedb.org/3/genre/movie/list?&api_key=a1e3836a26c3ae28cceba2193e011920`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setgenre(data.genres || []));
  }, []);

  const togglewatchlist = (movie) => {
    const index = watchlist.findIndex((m) => m.id === movie.id);
    if (index === -1) {
      setwatchlist([...watchlist, movie]);
    } else {
      setwatchlist([
        ...watchlist.slice(0, index),
        ...watchlist.slice(index + 1),
      ]);
    }
  };
  return (
    <WatchListContext.Provider value={{ watchlist, togglewatchlist,genre }}>
      {children}
    </WatchListContext.Provider>
  );
};
