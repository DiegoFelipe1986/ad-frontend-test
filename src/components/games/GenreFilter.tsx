

const GenreFilter = () => {
  return (
    <>
        <div className="flex items-center gap-2 justify-end">
            <span className="text-gray-600">Genre</span>
            <span className="text-gray-400">|</span>
            <select className="w-32 p-2 border border-gray-300 rounded-md">
                <option value="">All</option>
            </select>
        </div>
    </>
  )
}

export default GenreFilter