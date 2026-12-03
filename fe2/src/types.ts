export interface WeatherData {
    current?: {
        last_updated?: string;
        temp_c: number;
        feelslike_c: number;
        condition: {
            icon: string;
            text: string;
        };
    };
    forecast?: {
        forecastday: Array<{
            day: {
                mintemp_c: number;
                maxtemp_c: number;
                daily_chance_of_rain: number;
                daily_chance_of_snow: number;
            };
            hour: Array<{
                time: string;
                temp_c: number;
                precip_mm: number;
                chance_of_rain: number;
                chance_of_snow: number;
                wind_mph: number;
                wind_dir: string;
                gust_mph: number;
            }>;
            astro: {
                moon_illumination: number;
                moon_phase: string;
                moonrise: string;
                moonset: string;
            };
        }>;
    };
}

export interface TideRecord {
    tide: Array<{
        data: [string, string, string][];
    }>;
}
