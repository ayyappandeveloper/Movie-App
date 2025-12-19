export function GenreFilter({ genre, setselectgenre }) {
  return (
    <div className="bg-gray-500 px-3 bg-opacity-60 rounded">
      <select onChange={(e) => setselectgenre(e.target.value)}>
        <option>All Genre</option>
        {genre.map((genre) => {
          return (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          );
        })}
      </select>
    </div>
  );
}
