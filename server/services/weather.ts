import type { WeatherInfo } from "@shared/schema";

export async function getWeatherData(state: string, district: string): Promise<WeatherInfo> {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY || process.env.WEATHER_API_KEY || "";
    
    if (!apiKey) {
      console.log('Weather API key not found, using mock data');
      return getMockWeatherData();
    }

    const location = `${district}, ${state}, India`;
    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`;

    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(currentWeatherUrl),
      fetch(forecastUrl)
    ]);

    if (!currentResponse.ok || !forecastResponse.ok) {
      console.log('Weather API request failed, using mock data');
      return getMockWeatherData();
    }

    const currentWeather = await currentResponse.json();
    const forecastData = await forecastResponse.json();

    // Process forecast data (take one entry per day for next 7 days)
    const dailyForecast = [];
    const days = ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
    
    for (let i = 0; i < Math.min(7, forecastData.list.length); i += 8) { // Every 8th entry (24 hours apart)
      const forecast = forecastData.list[i];
      dailyForecast.push({
        day: days[Math.floor(i / 8)] || `Day ${Math.floor(i / 8) + 1}`,
        temp: `${Math.round(forecast.main.temp_max)}°/${Math.round(forecast.main.temp_min)}°`,
        condition: forecast.weather[0].main,
        icon: forecast.weather[0].icon
      });
    }

    return {
      temperature: Math.round(currentWeather.main.temp),
      humidity: currentWeather.main.humidity,
      rainfall: currentWeather.rain?.['1h'] || 0,
      windSpeed: Math.round(currentWeather.wind.speed * 3.6), // Convert m/s to km/h
      forecast: dailyForecast
    };

  } catch (error) {
    console.error('Error fetching weather data:', error);
    return getMockWeatherData();
  }
}

function getMockWeatherData(): WeatherInfo {
  return {
    temperature: 28,
    humidity: 65,
    rainfall: 12,
    windSpeed: 8,
    forecast: [
      { day: 'Today', temp: '28°/22°', condition: 'Clear', icon: '01d' },
      { day: 'Tomorrow', temp: '25°/19°', condition: 'Rain', icon: '10d' },
      { day: 'Day 3', temp: '27°/21°', condition: 'Cloudy', icon: '03d' },
      { day: 'Day 4', temp: '29°/23°', condition: 'Clear', icon: '01d' },
      { day: 'Day 5', temp: '26°/20°', condition: 'Rain', icon: '10d' },
      { day: 'Day 6', temp: '30°/24°', condition: 'Clear', icon: '01d' },
      { day: 'Day 7', temp: '28°/22°', condition: 'Cloudy', icon: '03d' }
    ]
  };
}
