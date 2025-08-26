import React, { useContext } from 'react';
import { UnitContext } from '../context/UnitContext';

const UnitSwitcher: React.FC = () => {
    const { unit, setUnit } = useContext(UnitContext);

    const handleUnitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setUnit(event.target.value);
    };

    return (
        <div className="unit-switcher">
            <label htmlFor="unit-select">Select Temperature Unit:</label>
            <select id="unit-select" value={unit} onChange={handleUnitChange}>
                <option value="metric">Celsius</option>
                <option value="imperial">Fahrenheit</option>
            </select>
        </div>
    );
};

export default UnitSwitcher;