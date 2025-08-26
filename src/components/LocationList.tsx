import React, { useContext } from 'react';
import { LocationContext } from '../context/LocationContext';

const LocationList: React.FC = () => {
    const { locations, removeLocation } = useContext(LocationContext);

    return (
        <div className="location-list">
            <h2>Saved Locations</h2>
            <ul>
                {locations.map((location, index) => (
                    <li key={index}>
                        {location}
                        <button onClick={() => removeLocation(location)}>Remove</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LocationList;