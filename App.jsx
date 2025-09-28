import React, { useState, useEffect, useCallback } from "react"
import { getWeatherData } from "./services/geminiService"
import { SearchBar } from "./components/SearchBar"
import { CurrentWeather } from "./components/CurrentWeather"
import { Forecast } from "./components/Forecast"
import { SourceAttribution } from "./components/SourceAttribution"

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
    <p className="text-white text-lg font-medium">Fetching Weather Data...</p>
  </div>
)

const ErrorDisplay = ({ message }) => (
  <div className="bg-red-500/80 text-white p-4 rounded-lg shadow-lg text-center">
    <h3 className="font-bold text-xl mb-2">An Error Occurred</h3>
    <p>{message}</p>
  </div>
)

export default function App() {
  const [location, setLocation] = useState("San Francisco")
  const [weatherData, setWeatherData] = useState(null)
  const [sources, setSources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchWeather = useCallback(async loc => {
    setLoading(true)
    setError(null)
    setWeatherData(null)
    setSources([])

    try {
      const { weather, sources: newSources } = await getWeatherData(loc)
      setWeatherData(weather)
      setSources(newSources)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred."
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWeather(location)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSearch = newLocation => {
    setLocation(newLocation)
    fetchWeather(newLocation)
  }

  return (
    <div className="min-h-screen text-white font-sans p-4 sm:p-6 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-shadow">
            The Weather App
          </h1>
          <p className="text-blue-100 mt-2 text-lg">
            Real-time weather App
          </p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        <main className="w-full">
          {loading && <LoadingSpinner />}
          {error && <ErrorDisplay message={error} />}
          {weatherData && !loading && !error && (
            <div className="space-y-8">
              <CurrentWeather data={weatherData.currentWeather} />
              <Forecast data={weatherData.forecast} />
              <SourceAttribution sources={sources} />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
