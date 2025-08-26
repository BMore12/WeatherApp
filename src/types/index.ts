export interface WeatherData {
    temperature: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface Location {
    name: string;
    latitude: number;
    longitude: number;
}

export interface Forecast {
    date: string;
    temperature: number;
    humidity: number;
    windSpeed: number;
    description: string;
    icon: string;
}

export interface UserSettings {
    theme: string;
    unit: 'Celsius' | 'Fahrenheit';
    savedLocations: Location[];
}