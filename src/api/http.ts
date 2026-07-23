import axios from 'axios';

export const owmClient = axios.create({
  baseURL: 'https://api.openweathermap.org',
  timeout: 10_000,
});
