import { useEffect, useState } from "react";
import { Moviescard } from "../components/MovieCard";

export function Content() {
  const [movies, setmovies] = useState([]);
  const [page, setpage] = useState(1);
  const [search, setsearch] = useState();
  useEffect(() => {
    let url = `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=a1e3836a26c3ae28cceba2193e011920`;
    if (search) {
      url = `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=a1e3836a26c3ae28cceba2193e011920`;
    }
    fetch(url)
      .then((res) => res.json())
      .then((data) => setmovies(data.results))
      .catch((err) => console.log("fetcherror:", err));
  }, [page, search]);
  return (
    <div className="p-4 pt-16">
      <input
        className="p-2 w-3/4 md:w-1/2 border 
        rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md
         text-white fixed top-20 left-1/2 transform -translate-x-1/2 z-10"
        placeholder="search Movies..."
        onChange={(e) => setsearch(e.target.value)}
      ></input>

      <div className="grid grid-cols-2 sm:3 md:grid-cols-3 lg:grid-cols-5 mt-20 gap-7 text-center">
        {movies.map(function (movie) {
          return <Moviescard key={movie.id} movie={movie} />;
        })}
      </div>
      <div className="flex justify-between mt-4">
        <button
          disabled={page == 1}
          className="border px-3 py-2 bg-[#121726] text-white rounded cursor-pointer"
          onClick={() => {
            setpage((prev) => prev - 1);
          }}
        >
          PREV
        </button>
        <button
          className="border px-3 py-2 bg-[#121726] text-white rounded cursor-pointer"
          onClick={() => {
            setpage((prev) => prev + 1);
          }}
        >
          NEXT
        </button>
      </div>
    </div>
  );
}
