import { computed, ref, shallowRef } from 'vue';
import { locateByIp } from '@/api/geoip';
import { fetchWeatherByCity, fetchWeatherByCoords } from '@/api/weather';
import { GeolocationError, locateUser } from '@/lib/geolocation';
import type { CitySuggestion } from '@/types/geocoding';
import type { CurrentWeather } from '@/types/weather';

const LAST_CITY_KEY = 'weather-sds:last-city';

type WeatherRequest = (signal: AbortSignal) => Promise<CurrentWeather>;

export function useWeather() {
  const weather = shallowRef<CurrentWeather | null>(null);
  const pendingLabel = ref<string | null>(null);
  const errorMessage = ref<string | null>(null);
  const hint = ref<string | null>(null);
  const isPending = computed(() => pendingLabel.value !== null);

  let controller: AbortController | null = null;
  let lastRequest: WeatherRequest | null = null;

  async function run(request: WeatherRequest, label: string): Promise<void> {
    lastRequest = request;
    controller?.abort();
    const current = new AbortController();
    controller = current;

    pendingLabel.value = label;
    errorMessage.value = null;
    hint.value = null;

    try {
      const result = await request(current.signal);
      if (current.signal.aborted) {
        return;
      }
      weather.value = result;
      saveLastCity(result.city);
    } catch (error) {
      if (current.signal.aborted) {
        return;
      }
      errorMessage.value =
        error instanceof Error ? error.message : 'Что-то пошло не так. Попробуйте ещё раз.';
    } finally {
      if (controller === current) {
        pendingLabel.value = null;
      }
    }
  }

  let geoToken = 0;

  async function locateAndShow(fallbackToSavedCity: boolean): Promise<void> {
    const token = ++geoToken;
    pendingLabel.value = 'Определяем местоположение…';
    errorMessage.value = null;

    let geoErrorMessage = 'Не удалось определить местоположение — найдите город через поиск.';

    try {
      const coords = await locateUser();
      if (token !== geoToken) {
        return;
      }
      await run((signal) => fetchWeatherByCoords(coords, signal), 'Запрашиваем погоду…');
      return;
    } catch (error) {
      if (token !== geoToken) {
        return;
      }
      if (error instanceof GeolocationError) {
        geoErrorMessage = error.message;
      }
    }

    pendingLabel.value = 'Определяем примерное местоположение…';
    try {
      const coords = await locateByIp();
      if (token !== geoToken) {
        return;
      }
      await run((signal) => fetchWeatherByCoords(coords, signal), 'Запрашиваем погоду…');
      if (weather.value && !errorMessage.value) {
        hint.value =
          'Местоположение определено примерно, по IP. Для точности разрешите доступ к геолокации.';
      }
      return;
    } catch {
      if (token !== geoToken) {
        return;
      }
    }

    if (fallbackToSavedCity) {
      const savedCity = readLastCity();
      if (savedCity) {
        await run((signal) => fetchWeatherByCity(savedCity, signal), 'Запрашиваем погоду…');
        return;
      }
    }

    pendingLabel.value = null;
    errorMessage.value = geoErrorMessage;
  }

  function init(): Promise<void> {
    return locateAndShow(true);
  }

  function locate(): void {
    void locateAndShow(false);
  }

  function searchCity(query: string): void {
    const city = query.trim();
    if (!city) {
      return;
    }
    geoToken += 1;
    void run((signal) => fetchWeatherByCity(city, signal), 'Ищем город…');
  }

  function searchPlace(place: CitySuggestion): void {
    geoToken += 1;
    void run(async (signal) => {
      const result = await fetchWeatherByCoords({ lat: place.lat, lon: place.lon }, signal);
      return { ...result, city: place.name, countryCode: place.countryCode };
    }, 'Запрашиваем погоду…');
  }

  function retry(): void {
    if (lastRequest) {
      void run(lastRequest, 'Пробуем ещё раз…');
    } else {
      void init();
    }
  }

  return {
    weather,
    isPending,
    pendingLabel,
    errorMessage,
    hint,
    init,
    locate,
    searchCity,
    searchPlace,
    retry,
  };
}

function saveLastCity(city: string): void {
  try {
    localStorage.setItem(LAST_CITY_KEY, city);
  } catch {
    return;
  }
}

function readLastCity(): string | null {
  try {
    return localStorage.getItem(LAST_CITY_KEY);
  } catch {
    return null;
  }
}
