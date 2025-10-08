# Weather App

A modern, responsive weather application built with Vue.js that provides comprehensive weather information for any location worldwide.

## Features

- **Location Search**: Search for weather information by entering any city or location
- **Current Weather**: View current weather conditions including temperature, weather icon, and location details
- **Weather Details**: See additional metrics like "feels like" temperature, humidity, wind speed, and precipitation
- **7-Day Forecast**: Browse a complete weekly forecast with daily high/low temperatures and weather icons
- **Hourly Forecast**: View detailed hourly weather changes throughout the day
- **Day Selection**: Switch between different days of the week in the hourly forecast
- **Unit Conversion**: Toggle between Imperial and Metric measurement units
- **Responsive Design**: Optimized layout for all device screen sizes
- **Recent Searches**: Quick access to previously searched locations
- **Autocomplete**: Smart location suggestions as you type

## Technology Stack

- **Vue.js 3** - Progressive JavaScript framework
- **Vite** - Fast build tool and development server
- **Composition API** - Modern Vue.js reactive system
- **CSS Grid & Flexbox** - Responsive layout system
- **Custom Fonts** - Bricolage Grotesque and DM Sans typography

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local development URL

## Project Structure

```
src/
├── components/          # Vue components
│   ├── WeatherApp.vue  # Main application component
│   ├── Header.vue      # Navigation and units toggle
│   ├── SearchSection.vue # Location search interface
│   ├── CurrentWeather.vue # Current weather display
│   ├── WeatherDetails.vue # Additional weather metrics
│   ├── DailyForecast.vue # 7-day forecast
│   └── HourlyForecast.vue # Hourly weather data
├── composables/        # Vue composables
│   └── useWeatherAPI.js # Weather data management
└── style.css          # Global styles
```

## Usage

1. **Search for Weather**: Enter a city name in the search bar
2. **View Current Conditions**: See temperature, weather icon, and location
3. **Check Details**: View humidity, wind speed, and precipitation data
4. **Browse Forecast**: Scroll through the 7-day forecast
5. **Hourly View**: Click on different days to see hourly breakdowns
6. **Change Units**: Use the units dropdown to switch between Imperial/Metric

## Development

Built with modern web development practices:
- Component-based architecture
- Reactive state management
- Responsive design principles
- Accessibility considerations
- Performance optimization

## Developer

Developed by [Mokhtar Sidi](https://mokhtar-fullstack.vercel.app/)
