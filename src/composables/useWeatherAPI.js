import { ref, reactive } from 'vue'

export function useWeatherAPI() {
  const currentWeather = ref(null)
  const dailyForecast = ref([])
  const hourlyForecast = ref({})
  const loading = ref(false)
  const error = ref('')
  const units = ref('metric')
  const recentSearches = ref([])
  const autocompleteSuggestions = ref([])
  const autocompleteLoading = ref(false)

  const STORAGE_KEY = 'weather-app-recent-searches'
  const MAX_RECENT_SEARCHES = 5

  const API_BASE_URL = 'https://api.open-meteo.com/v1/forecast'

  const getWeatherIcon = (weatherCode) => {
    const iconMap = {
      0: 'sunny',
      1: 'partly-cloudy',
      2: 'partly-cloudy',
      3: 'overcast',
      45: 'fog',
      48: 'fog',
      51: 'drizzle',
      53: 'drizzle',
      55: 'drizzle',
      61: 'rain',
      63: 'rain',
      65: 'rain',
      71: 'snow',
      73: 'snow',
      75: 'snow',
      77: 'snow',
      80: 'rain',
      81: 'rain',
      82: 'rain',
      85: 'snow',
      86: 'snow',
      95: 'storm',
      96: 'storm',
      99: 'storm'
    }
    
    return iconMap[weatherCode] || 'sunny'
  }

  const getWeatherDescription = (weatherCode) => {
    const descriptionMap = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    }
    
    return descriptionMap[weatherCode] || 'Clear sky'
  }

  const formatLocation = (location) => {
    const parts = location.split(',')
    if (parts.length >= 2) {
      return `${parts[0].trim()}, ${parts[1].trim()}`
    }
    return location
  }

  const loadRecentSearches = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        recentSearches.value = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Error loading recent searches:', error)
      recentSearches.value = []
    }
  }

  const saveRecentSearch = (location) => {
    try {
      const formattedLocation = formatLocation(location)
      
      const existingIndex = recentSearches.value.findIndex(
        search => search.toLowerCase() === formattedLocation.toLowerCase()
      )
      
      if (existingIndex !== -1) {
        recentSearches.value.splice(existingIndex, 1)
      }
      
      recentSearches.value.unshift(formattedLocation)
      
      if (recentSearches.value.length > MAX_RECENT_SEARCHES) {
        recentSearches.value = recentSearches.value.slice(0, MAX_RECENT_SEARCHES)
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches.value))
    } catch (error) {
      console.error('Error saving recent search:', error)
    }
  }

  const clearRecentSearches = () => {
    try {
      recentSearches.value = []
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Error clearing recent searches:', error)
    }
  }

  const getAutocompleteSuggestions = async (query) => {
    if (!query.trim() || query.length < 2) {
      autocompleteSuggestions.value = []
      return
    }

    autocompleteLoading.value = true

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch autocomplete suggestions')
      }

      const data = await response.json()
      
      if (data.results && data.results.length > 0) {
        autocompleteSuggestions.value = data.results.map(location => ({
          name: location.name,
          country: location.country,
          admin1: location.admin1,
          displayName: formatLocation(`${location.name}, ${location.country}`)
        }))
      } else {
        autocompleteSuggestions.value = []
      }
    } catch (error) {
      console.error('Autocomplete error:', error)
      autocompleteSuggestions.value = []
    } finally {
      autocompleteLoading.value = false
    }
  }

  const clearAutocompleteSuggestions = () => {
    autocompleteSuggestions.value = []
  }

  const searchLocation = async (query) => {
    if (!query.trim()) return

    loading.value = true
    error.value = ''

    try {
      const geocodingResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
      )
      
      if (!geocodingResponse.ok) {
        throw new Error('Failed to fetch location data')
      }

      const geocodingData = await geocodingResponse.json()
      
      if (!geocodingData.results || geocodingData.results.length === 0) {
        throw new Error('Location not found')
      }

      const location = geocodingData.results[0]
      const { latitude, longitude, name, country } = location

      const params = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
        hourly: 'temperature_2m,weather_code',
        timezone: 'auto',
        forecast_days: 7
      })

      if (units.value === 'imperial') {
        params.append('temperature_unit', 'fahrenheit')
        params.append('wind_speed_unit', 'mph')
      }

      const weatherResponse = await fetch(`${API_BASE_URL}?${params}`)
      
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather data')
      }

      const weatherData = await weatherResponse.json()
      
      const formattedLocation = formatLocation(`${name}, ${country}`)
      
      currentWeather.value = {
        location: formattedLocation,
        temperature: weatherData.current.temperature_2m,
        feelsLike: weatherData.current.apparent_temperature,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        precipitation: weatherData.current.precipitation,
        icon: getWeatherIcon(weatherData.current.weather_code),
        description: getWeatherDescription(weatherData.current.weather_code),
        time: weatherData.current.time
      }

      saveRecentSearch(formattedLocation)

      dailyForecast.value = weatherData.daily.time.slice(0, 7).map((date, index) => ({
        date,
        name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        maxTemp: weatherData.daily.temperature_2m_max[index],
        minTemp: weatherData.daily.temperature_2m_min[index],
        icon: getWeatherIcon(weatherData.daily.weather_code[index]),
        description: getWeatherDescription(weatherData.daily.weather_code[index])
      }))

      const hourlyData = weatherData.hourly
      const hourlyByDay = {}
      
      hourlyData.time.forEach((time, index) => {
        const date = new Date(time)
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' })
        const timeStr = date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          hour12: true 
        }).replace(':00', '')

        if (!hourlyByDay[dayName]) {
          hourlyByDay[dayName] = []
        }

        hourlyByDay[dayName].push({
          time: timeStr,
          temperature: hourlyData.temperature_2m[index],
          icon: getWeatherIcon(hourlyData.weather_code[index]),
          description: getWeatherDescription(hourlyData.weather_code[index])
        })
      })

      hourlyForecast.value = hourlyByDay

    } catch (err) {
      error.value = err.message
      console.error('Weather API error:', err)
    } finally {
      loading.value = false
    }
  }

  const changeUnits = (newUnits) => {
    units.value = newUnits
    if (currentWeather.value) {
      searchLocation(currentWeather.value.location)
    }
  }

  const changeDay = (day) => {
    console.log('Day changed to:', day)
  }

  loadRecentSearches()

  return {
    currentWeather,
    dailyForecast,
    hourlyForecast,
    loading,
    error,
    units,
    recentSearches,
    autocompleteSuggestions,
    autocompleteLoading,
    searchLocation,
    changeUnits,
    changeDay,
    clearRecentSearches,
    getAutocompleteSuggestions,
    clearAutocompleteSuggestions
  }
}
