import React, { useState, useContext } from 'react';
import { LocationContext } from '../context/LocationContext';

const LocationSearch: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { addLocation } = useContext(LocationContext);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchTerm) {
            addLocation(searchTerm);
            setSearchTerm('');
        }
    };

    return (
        <div className="location-search">
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search for a location"
                    required
                />
                <button type="submit">Search</button>
            </form>
        </div>
    );
};

export default LocationSearch;