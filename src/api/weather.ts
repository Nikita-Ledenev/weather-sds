import axios from 'axios';
import { owmClient } from './http';
import type {
  Coordinates,
  CurrentWeather,
  OwmCurrentWeatherResponse,
  OwmGeoResult,
} from '@/types/weather';

const API_KEY = process.env.OWM_API_KEY ?? '';

export type WeatherErrorKind =
  | 'no-key'
  | 'auth'
  | 'not-found'
  | 'rate-limit'
  | 'server'
  | 'timeout'
  | 'network'
  | 'unknown';

export class WeatherApiError extends Error {
  constructor(
    message: string,
    readonly kind: WeatherErrorKind,
  ) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

export function fetchWeatherByCoords(coords: Coordinates, signal?: AbortSignal): Promise<CurrentWeather> {
  return requestWeather(coords, signal);
}

export async function fetchWeatherByCity(city: string, signal?: AbortSignal): Promise<CurrentWeather> {
  ensureApiKey();

  try {
    const { data: places } = await owmClient.get<OwmGeoResult[]>('/geo/1.0/direct', {
      params: { q: city.trim(), limit: 1, appid: API_KEY },
      signal,
    });

    const place = places[0];
    if (!place) {
      throw new WeatherApiError('Город не найден. Проверьте название и попробуйте ещё раз.', 'not-found');
    }

    const weather = await requestWeather({ lat: place.lat, lon: place.lon }, signal);
    return {
      ...weather,
      city: place.local_names?.ru ?? place.name,
      countryCode: place.country,
    };
  } catch (error) {
    throw toWeatherError(error);
  }
}

async function requestWeather(coords: Coordinates, signal?: AbortSignal): Promise<CurrentWeather> {
  ensureApiKey();

  try {
    const { data } = await owmClient.get<OwmCurrentWeatherResponse>('/data/2.5/weather', {
      params: { lat: coords.lat, lon: coords.lon, appid: API_KEY, units: 'metric', lang: 'ru' },
      signal,
    });
    return toCurrentWeather(data);
  } catch (error) {
    throw toWeatherError(error);
  }
}

function ensureApiKey(): void {
  if (!API_KEY) {
    throw new WeatherApiError(
      'Не задан API-ключ OpenWeatherMap. Добавьте OWM_API_KEY в файл .env и перезапустите сборку.',
      'no-key',
    );
  }
}

function toCurrentWeather(data: OwmCurrentWeatherResponse): CurrentWeather {
  const condition = data.weather[0];

  return {
    city: data.name,
    countryCode: data.sys.country ?? '',
    description: condition?.description ?? 'без описания',
    icon: condition?.icon ?? '01d',
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    windDeg: data.wind.deg,
    pressure: data.main.pressure,
    observedAt: data.dt,
    timezoneOffset: data.timezone,
  };
}

function toWeatherError(error: unknown): Error {
  if (error instanceof WeatherApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    if (axios.isCancel(error)) {
      return error;
    }

    if (error.response) {
      const { status } = error.response;
      if (status === 404) {
        return new WeatherApiError('Город не найден. Проверьте название и попробуйте ещё раз.', 'not-found');
      }
      if (status === 401) {
        return new WeatherApiError(
          'API-ключ не принят сервером. Проверьте OWM_API_KEY — новые ключи активируются до часа.',
          'auth',
        );
      }
      if (status === 429) {
        return new WeatherApiError('Слишком много запросов к сервису погоды. Подождите немного.', 'rate-limit');
      }
      return new WeatherApiError(`Сервис погоды ответил ошибкой (${status}). Попробуйте позже.`, 'server');
    }

    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return new WeatherApiError('Сервис погоды не отвечает. Попробуйте ещё раз.', 'timeout');
    }

    return new WeatherApiError('Нет соединения с сервисом погоды. Проверьте интернет.', 'network');
  }

  return new WeatherApiError('Что-то пошло не так. Попробуйте ещё раз.', 'unknown');
}
