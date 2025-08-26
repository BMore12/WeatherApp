import { useState, useEffect } from 'react';
import { fetchWeatherData } from '../services/weatherService';

const useWeather = (location) => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getWeatherData = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchWeatherData(location);
                setWeatherData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (location) {
            getWeatherData();
        }
    }, [location]);

    return { weatherData, loading, error };
};

export default useWeather;