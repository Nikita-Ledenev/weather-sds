import type { Coordinates } from '@/types/weather';

export class GeolocationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GeolocationError';
  }
}

export function locateUser(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new GeolocationError('Браузер не поддерживает геолокацию — найдите город через поиск.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ lat: coords.latitude, lon: coords.longitude }),
      (error) => reject(new GeolocationError(messageFor(error))),
      { timeout: 8_000, maximumAge: 5 * 60_000 },
    );
  });
}

function messageFor(error: GeolocationPositionError): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return 'Доступ к геолокации закрыт — найдите свой город через поиск.';
    case error.POSITION_UNAVAILABLE:
      return 'Не удалось определить местоположение — найдите город через поиск.';
    case error.TIMEOUT:
      return 'Определение местоположения заняло слишком много времени — найдите город через поиск.';
    default:
      return 'Не удалось определить местоположение — найдите город через поиск.';
  }
}
