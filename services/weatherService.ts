
import { GoogleGenAI, Type } from "@google/genai";
import type { WeatherData } from '../types';

const getAi = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set");
    }
    return new GoogleGenAI({ apiKey });
}

export const fetchWeatherData = async (latitude: number, longitude: number): Promise<WeatherData> => {
    const ai = getAi();
    const prompt = `Provide a complete weather report for the location with latitude ${latitude} and longitude ${longitude}. I need current weather, air quality, a 5-hour hourly forecast, and a 7-day daily forecast.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        location: {
                            type: Type.OBJECT,
                            properties: {
                                city: { type: Type.STRING },
                                country: { type: Type.STRING }
                            }
                        },
                        current: {
                            type: Type.OBJECT,
                            properties: {
                                temperature: { type: Type.NUMBER },
                                condition: { type: Type.STRING },
                                high: { type: Type.NUMBER },
                                low: { type: Type.NUMBER },
                                windSpeed: { type: Type.NUMBER },
                                humidity: { type: Type.NUMBER },
                                uvIndex: { type: Type.NUMBER },
                                pressure: { type: Type.NUMBER },
                            }
                        },
                        airQuality: {
                            type: Type.OBJECT,
                            properties: {
                                aqi: { type: Type.NUMBER },
                                level: { type: Type.STRING },
                                pm25: { type: Type.NUMBER },
                                pm10: { type: Type.NUMBER },
                                no2: { type: Type.NUMBER },
                                o3: { type: Type.NUMBER },
                                recommendation: { type: Type.STRING },
                            }
                        },
                        hourly: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    time: { type: Type.STRING },
                                    temperature: { type: Type.NUMBER },
                                    condition: { type: Type.STRING },
                                }
                            }
                        },
                        daily: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    day: { type: Type.STRING },
                                    condition: { type: Type.STRING },
                                    high: { type: Type.NUMBER },
                                    low: { type: Type.NUMBER },
                                }
                            }
                        }
                    }
                }
            }
        });

        const jsonString = response.text;
        const weatherData = JSON.parse(jsonString);
        
        // Ensure arrays are of correct length
        weatherData.hourly = weatherData.hourly.slice(0, 5);
        weatherData.daily = weatherData.daily.slice(0, 7);
        
        return weatherData;

    } catch (error) {
        console.error("Error fetching weather data from Gemini API:", error);
        throw new Error("Failed to fetch weather data.");
    }
};
