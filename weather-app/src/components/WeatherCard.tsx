import type { WeatherData } from "../types/Weather"

interface WeatherCardProps {
  weather: WeatherData
}

function WeatherCard({
  weather,
}: WeatherCardProps) {
  return (
    <div className="weather-card">
      <h2>
        {weather.location.name}
      </h2>

      <img
        src={
          weather.current.condition.icon
        }
        alt="weather"
      />

      <h3>
        {weather.current.temp_c}°C
      </h3>

      <p>
        {weather.current.condition.text}
      </p>
    </div>
  )
}

export default WeatherCard