
interface GenreFilterProps {
  availableGenres: string[];
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
}

const GenreFilter = ({ availableGenres, selectedGenre, onGenreChange }: GenreFilterProps) => {
  return (
    <>
        <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-600">Genre</span>
            <span className="text-gray-400">|</span>
            <select 
              className="w-32 p-2 border border-gray-300 rounded-md"
              value={selectedGenre}
              onChange={(e) => onGenreChange(e.target.value)}
            >
                <option value="">All</option>
                {availableGenres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
            </select>
        </div>
    </>
  )
}

export default GenreFilter