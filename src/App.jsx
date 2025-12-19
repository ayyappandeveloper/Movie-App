import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./pages/Navbar";
import { Content } from "./pages/Content";
import { Watchlist } from "./pages/Watchlist";
import { WatchListProvider } from "./context/WatchListContext";

function App() {
  return (
    <WatchListProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Content />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </BrowserRouter>
    </WatchListProvider>
  );
}

export default App;
