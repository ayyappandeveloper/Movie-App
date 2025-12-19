import { GenreFilter } from "../components/GenreFilter";
import { WatchListContext } from "../context/WatchListContext";
import { useContext, useState } from "react";
import { Moviescard } from "../components/MovieCard";
export function Watchlist() {
  const { watchlist, genre } = useContext(WatchListContext);
  const [search, setsearch] = useState("");
  const [selectgenre, setselectgenre] = useState();

  const filteredMovies = watchlist
    .filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))
    .filter((movie) => {
      return !selectgenre || movie.genre_ids.includes(Number(selectgenre));
    });

  return (
    <div className="p-4 pt-16">
      <input
        className="p-2 w-3/4 md:w-1/2 border 
        rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md
         text-white fixed top-20 left-1/2 transform -translate-x-1/2 z-10"
        placeholder="search Movies..."
        onChange={(e) => setsearch(e.target.value)}
      ></input>
      <div className="mt-20 flex justify-center">
        <GenreFilter genre={genre} setselectgenre={setselectgenre} />
      </div>
      <div className="grid grid-cols-2 sm:3 md:grid-cols-3 lg:grid-cols-5 mt-20 gap-7 text-center">
        {filteredMovies.map(function (movie) {
          return <Moviescard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
}
