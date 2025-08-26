import React from 'react';
import WeatherCard from '../components/WeatherCard';
import LocationSearch from '../components/LocationSearch';
import LocationList from '../components/LocationList';
import ForecastTabs from '../components/ForecastTabs';
import { useWeather } from '../hooks/useWeather';
import { useLocation } from '../hooks/useLocation';

const Home: React.FC = () => {
    const { currentWeather, fetchWeather } = useWeather();
    const { currentLocation, savedLocations } = useLocation();

    React.useEffect(() => {
        if (currentLocation) {
            fetchWeather(currentLocation);
        }
    }, [currentLocation, fetchWeather]);

    return (
        <div className="home">
            <LocationSearch />
            <LocationList locations={savedLocations} />
            {currentWeather && <WeatherCard weather={currentWeather} />}
            <ForecastTabs />
        </div>
    );
};

export default Home;