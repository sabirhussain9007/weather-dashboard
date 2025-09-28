import React from "react"
import { WeatherIcon } from "./WeatherIcon"

export const CurrentWeather = ({ data }) => {
  return (
    <div className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <div className="flex-grow">
          <h2 className="text-2xl font-bold">{data.location}</h2>
          <p className="text-lg text-blue-100">{data.condition}</p>
          <div className="text-7xl font-extrabold my-4">
            {Math.round(data.temperature)}°C
          </div>
        </div>
        <div className="flex-shrink-0 text-center mb-6 sm:mb-0 sm:mr-6">
          <WeatherIcon
            icon={data.icon}
            className="w-32 h-32 text-yellow-300 drop-shadow-lg"
          />
        </div>
        <div className="w-full sm:w-auto grid grid-cols-2 gap-x-8 gap-y-4 text-center sm:text-left text-lg">
          <div className="font-semibold">Wind Speed</div>
          <div>{data.windSpeed} km/h</div>
          <div className="font-semibold">Humidity</div>
          <div>{data.humidity}%</div>
        </div>
      </div>
    </div>
  )
}
