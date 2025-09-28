
export type WeatherIconType = "Sunny" | "Cloudy" | "Rainy" | "Snowy" | "Windy" | "Thunderstorm" | "PartlyCloudy";

export interface CurrentWeatherInfo {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: WeatherIconType;
}

export interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: WeatherIconType;
}

export interface WeatherData {
  currentWeather: CurrentWeatherInfo;
  forecast: ForecastDay[];
}

export interface GroundingSource {
    uri: string;
    title: string;
}
