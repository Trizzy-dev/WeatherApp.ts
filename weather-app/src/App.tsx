import { useState } from "react"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import type { WeatherData } from "./types/Weather"

function App() {
  const [city, setCity] =
    useState("")

  const [weather, setWeather] =
    useState<WeatherData | null>(
      null
    )

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState("")

  const searchWeather = async () => {

      if (loading) return

      if (!city.trim()) {
        setError(
          "Please enter a city name"
        )
        return
      }

      setWeather(null)

      setError("")

      setLoading(true)


      try {

        const API_KEY="f2eb3f7ef4fb459faea120004262206"

        const response =
          await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city.trim()}`
          )

        if (!response.ok) {
          throw new Error(
            "City not found"
          )
        }

        const data =
          await response.json()

        setWeather(data)

        setCity("")

      } catch (error) {

        if (
          error instanceof Error
        ) {
          setError(
            error.message
          )
        } else {
          setError(
            "Something went wrong"
          )
        }

      } finally {

        setLoading(false)

      }
    }

  return (
    <div>
      <h1>Weather App</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        searchWeather={searchWeather}
        loading={loading}
      />

      {loading && (
        <p>Loading...</p>
      )}

      {error && (
        <p>{error}</p>
      )}

      {weather && (
        <WeatherCard
          weather={weather}
        />
      )}
    </div>
  )
}

export default App