import axios from 'axios';
import type { Coordinates } from '@/types/weather';

interface GeoJsResponse {
  latitude?: string;
  longitude?: string;
}

export async function locateByIp(signal?: AbortSignal): Promise<Coordinates> {
  const { data } = await axios.get<GeoJsResponse>('https://get.geojs.io/v1/ip/geo.json', {
    timeout: 8_000,
    signal,
  });

  const lat = Number(data.latitude);
  const lon = Number(data.longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('IP-геолокация не вернула координаты');
  }
  return { lat, lon };
}
