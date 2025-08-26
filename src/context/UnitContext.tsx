import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UnitContextType {
    unit: 'Celsius' | 'Fahrenheit';
    toggleUnit: () => void;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export const UnitProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [unit, setUnit] = useState<'Celsius' | 'Fahrenheit'>('Celsius');

    const toggleUnit = () => {
        setUnit((prevUnit) => (prevUnit === 'Celsius' ? 'Fahrenheit' : 'Celsius'));
    };

    return (
        <UnitContext.Provider value={{ unit, toggleUnit }}>
            {children}
        </UnitContext.Provider>
    );
};

export const useUnit = (): UnitContextType => {
    const context = useContext(UnitContext);
    if (!context) {
        throw new Error('useUnit must be used within a UnitProvider');
    }
    return context;
};