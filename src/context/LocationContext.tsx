import React, { createContext, useContext, useState, useEffect } from 'react';

interface LocationContextType {
    currentLocation: string;
    savedLocations: string[];
    setCurrentLocation: (location: string) => void;
    addLocation: (location: string) => void;
    removeLocation: (location: string) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentLocation, setCurrentLocation] = useState<string>('');
    const [savedLocations, setSavedLocations] = useState<string[]>(() => {
        const saved = localStorage.getItem('savedLocations');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('savedLocations', JSON.stringify(savedLocations));
    }, [savedLocations]);

    const addLocation = (location: string) => {
        if (!savedLocations.includes(location)) {
            setSavedLocations((prev) => [...prev, location]);
        }
    };

    const removeLocation = (location: string) => {
        setSavedLocations((prev) => prev.filter((loc) => loc !== location));
    };

    return (
        <LocationContext.Provider value={{ currentLocation, savedLocations, setCurrentLocation, addLocation, removeLocation }}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLocation = (): LocationContextType => {
    const context = useContext(LocationContext);
    if (!context) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
};