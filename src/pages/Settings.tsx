import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { UnitContext } from '../context/UnitContext';

const Settings: React.FC = () => {
    const { theme, setTheme } = useContext(ThemeContext);
    const { unit, setUnit } = useContext(UnitContext);

    const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setTheme(event.target.value);
    };

    const handleUnitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setUnit(event.target.value);
    };

    return (
        <div className="settings">
            <h1>Settings</h1>
            <div className="setting-item">
                <label htmlFor="theme">Select Theme:</label>
                <select id="theme" value={theme} onChange={handleThemeChange}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                </select>
            </div>
            <div className="setting-item">
                <label htmlFor="unit">Select Temperature Unit:</label>
                <select id="unit" value={unit} onChange={handleUnitChange}>
                    <option value="celsius">Celsius</option>
                    <option value="fahrenheit">Fahrenheit</option>
                </select>
            </div>
        </div>
    );
};

export default Settings;