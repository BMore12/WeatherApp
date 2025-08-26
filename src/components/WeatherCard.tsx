import React from 'react';

interface WeatherCardProps {
    location: string;
    temperature: number;
    humidity: number;
    windSpeed: number;
    unit: 'C' | 'F';
}

const WeatherCard: React.FC<WeatherCardProps> = ({ location, temperature, humidity, windSpeed, unit }) => {
    const displayTemperature = unit === 'C' ? temperature : (temperature * 9/5) + 32;

    return (
        <div className="weather-card">
            <h2>{location}</h2>
            <p>Temperature: {displayTemperature.toFixed(1)}°{unit}</p>
            <p>Humidity: {humidity}%</p>
            <p>Wind Speed: {windSpeed} m/s</p>
        </div>
    );
};

export default WeatherCard;