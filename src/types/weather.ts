export interface Coordinates {
  lat: number;
  lon: number;
}

export interface OwmGeoResult {
  name: string;
  local_names?: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export interface OwmCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface OwmCurrentWeatherResponse {
  coord: { lon: number; lat: number };
  weather: OwmCondition[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: { all: number };
  visibility?: number;
  dt: number;
  timezone: number;
  sys: {
    country?: string;
    sunrise: number;
    sunset: number;
  };
  name: string;
  cod: number;
}

export interface CurrentWeather {
  city: string;
  countryCode: string;
  description: string;
  icon: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDeg: number;
  pressure: number;
  observedAt: number;
  timezoneOffset: number;
}
