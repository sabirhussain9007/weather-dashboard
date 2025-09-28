import React from "react"
import { WeatherIcon } from "./WeatherIcon"

const ForecastCard = ({ day }) => (
  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-lg flex flex-col items-center text-center border border-white/10 transition-transform transform hover:scale-105 hover:bg-white/30">
    <h4 className="font-bold text-lg">{day.day}</h4>
    <WeatherIcon
      icon={day.icon}
      className="w-16 h-16 my-2 text-yellow-300 drop-shadow-md"
    />
    <p className="text-sm text-blue-100 mb-2">{day.condition}</p>
    <div className="font-semibold text-md">
      <span>{Math.round(day.high)}°</span> /{" "}
      <span className="opacity-70">{Math.round(day.low)}°</span>
    </div>
  </div>
)

export const Forecast = ({ data }) => {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-4 text-center">5-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {data.map((day, index) => (
          <ForecastCard key={index} day={day} />
        ))}
      </div>
    </div>
  )
}
