import { WeatherData } from '../types';

const CACHE_KEY = 'weatherData';

export const saveWeatherDataToCache = (data: WeatherData) => {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
};

export const getWeatherDataFromCache = (): WeatherData | null => {
    const cachedData = localStorage.getItem(CACHE_KEY);
    return cachedData ? JSON.parse(cachedData) : null;
};

export const clearWeatherDataCache = () => {
    localStorage.removeItem(CACHE_KEY);
};