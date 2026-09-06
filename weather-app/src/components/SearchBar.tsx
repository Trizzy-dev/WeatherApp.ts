interface SearchBarProps {
  city: string

  setCity: (
    city: string
  ) => void

  searchWeather: () => void

  loading: boolean
}

function SearchBar({city, setCity, searchWeather, loading,}: SearchBarProps) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            searchWeather()
          }
        }}
      />

      <button
        onClick={searchWeather}
        disabled={loading}
      >
        {loading
          ? "Searching..."
          : "Search"}
      </button>
    </div>
  )
}

export default SearchBar