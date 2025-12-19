import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useContext } from "react";
import { WatchListContext } from "../context/WatchListContext";

export function Moviescard({ movie }) {
  const { togglewatchlist, watchlist } = useContext(WatchListContext);

  const inwatchlist = watchlist.some((m) => m.id == movie.id);
  console.log("watchlist", watchlist);
  return (
    <div>
      <div className="p-2  bg-gray-700 text-white rounded-lg shadow-md relative ">
        <img
          className="w-full h-60 object-contain rounded-sm"
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        ></img>
        <h1 className=" text-lg font-bold">{movie.title}</h1>
        <p>{movie.release_date}</p>
        <div className="absolute top-3 right-5">
          <button
            className="cursor-pointer"
            onClick={() => togglewatchlist(movie)}
          >
            {inwatchlist ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </div>
  );
}
