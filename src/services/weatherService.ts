import axios from 'axios';

const API_KEY = '45fd1ceaeafcf3caffa8fbfb2b8ef9ed';//from OpenWeatherMap

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export const fetchCurrentWeather = async (location: string, units: string = 'metric') => {
    try {
        const response = await axios.get(`${BASE_URL}?q=${location}&units=${units}&appid=${API_KEY}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching current weather data');
    }
};

export const fetchWeatherForecast = async (location: string, units: string = 'metric') => {
    try {
        const response = await axios.get(`${FORECAST_URL}?q=${location}&units=${units}&appid=${API_KEY}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching weather forecast data');
    }
};