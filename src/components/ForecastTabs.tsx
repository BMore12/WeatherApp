import React, { useState } from 'react';

type DailyData = {
    date: string;
    temperature: number;
    humidity: number;
    windSpeed: number;
};

type HourlyData = {
    time: string;
    temperature: number;
    humidity: number;
    windSpeed: number;
};

interface ForecastTabsProps {
    hourlyData: HourlyData[];
    dailyData: DailyData[];
}

const ForecastTabs: React.FC<ForecastTabsProps> = ({ hourlyData, dailyData }) => {
    const [activeTab, setActiveTab] = useState<'daily' | 'hourly'>('daily');

    const handleTabChange = (tab: 'daily' | 'hourly') => {
        setActiveTab(tab);
    };

    return (
        <div className="forecast-tabs">
            <div className="tab-buttons">
                <button 
                    className={activeTab === 'daily' ? 'active' : ''} 
                    onClick={() => handleTabChange('daily')}
                    aria-pressed={activeTab === 'daily'}
                >
                    Daily Forecast
                </button>
                <button
                    className={activeTab === 'hourly' ? 'active' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleTabChange('hourly')}
                    aria-pressed={activeTab === 'hourly'}
                >
                    Hourly Forecast
                </button>
            </div>
            <div className="tab-content">
                {activeTab === 'daily' && (
                    <div className="daily-forecast">
                        {dailyData.map((day, index) => (
                            <div key={index} className="daily-item">
                                <h3>{day.date}</h3>
                                <p>Temperature: {day.temperature}°</p>
                                <p>Humidity: {day.humidity}%</p>
                                <p>Wind Speed: {day.windSpeed} km/h</p>
                            </div>
                        ))}
                    </div>
                )}
                {activeTab === 'hourly' && (
                    <div className="hourly-forecast">
                        {hourlyData.map((hour, index) => (
                            <div key={index} className="hourly-item">
                                <h3>{hour.time}</h3>
                                <p>Temperature: {hour.temperature}°</p>
                                <p>Humidity: {hour.humidity}%</p>
                                <p>Wind Speed: {hour.windSpeed} km/h</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForecastTabs;