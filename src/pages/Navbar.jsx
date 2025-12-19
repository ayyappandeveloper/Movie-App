import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { WatchListContext } from "../context/WatchListContext";
export function Navbar() {
  const { watchlist } = useContext(WatchListContext);
  return (
    <nav class="flex bg-[#121726] text-white p-4  justify-between fixed z-10 top-0 w-full">
      <NavLink className="text-lg" to="/">
        MovieApp{" "}
      </NavLink>
      <NavLink to="/watchlist" className="text-lg">
        Watchlist({watchlist.length})
      </NavLink>
    </nav>
  );
}
