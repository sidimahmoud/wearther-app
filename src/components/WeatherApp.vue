<template>
  <div class="weather-app">
    <Header @units-change="handleUnitsChange" @go-home="handleGoHome" />
    
    <main class="main-content">
      <SearchSection 
        @search="handleSearch" 
        @retry="handleRetry"
        :loading="loading"
        :error="error"
        :has-searched="!!currentWeather"
        :recent-searches="recentSearches"
        :autocomplete-suggestions="autocompleteSuggestions"
        :autocomplete-loading="autocompleteLoading"
        @clear-recent="handleClearRecent"
        @get-autocomplete="handleGetAutocomplete"
        @clear-autocomplete="handleClearAutocomplete"
      />
      
      <div v-if="loading" class="loading-state">
        <img src="/assets/images/icon-loading.svg" alt="Loading" class="loading-icon" />
        <p>Loading weather data...</p>
      </div>
      
      <div v-else-if="currentWeather" class="weather-content">
        <CurrentWeather 
          :weather="currentWeather"
          :units="units"
        />
        
        <WeatherDetails 
          :weather="currentWeather"
          :units="units"
        />
        
        <DailyForecast 
          v-if="dailyForecast"
          :forecast="dailyForecast"
          :units="units"
        />
        
        <HourlyForecast 
          v-if="hourlyForecast"
          :forecast="hourlyForecast"
          :units="units"
          @day-change="handleDayChange"
        />
      </div>
      
      <footer class="contact-section">
        <div class="contact-content">
          <p class="contact-text">Developed by</p>
          <a 
            href="https://mokhtar-fullstack.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="portfolio-link"
          >
            Mokhtar sidi
          </a>
        </div>
      </footer>
    </main>
  </div>
</template>

<script>
import Header from './Header.vue'
import SearchSection from './SearchSection.vue'
import CurrentWeather from './CurrentWeather.vue'
import WeatherDetails from './WeatherDetails.vue'
import DailyForecast from './DailyForecast.vue'
import HourlyForecast from './HourlyForecast.vue'
import { useWeatherAPI } from '../composables/useWeatherAPI'

export default {
  name: 'WeatherApp',
  components: {
    Header,
    SearchSection,
    CurrentWeather,
    WeatherDetails,
    DailyForecast,
    HourlyForecast
  },
  setup() {
    const {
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
    } = useWeatherAPI()

    const handleSearch = (location) => {
      searchLocation(location)
    }

    const handleRetry = (location) => {
      searchLocation(location)
    }

    const handleUnitsChange = (newUnits) => {
      changeUnits(newUnits)
    }

    const handleDayChange = (day) => {
      changeDay(day)
    }

    const handleClearRecent = () => {
      clearRecentSearches()
    }

    const handleGetAutocomplete = (query) => {
      getAutocompleteSuggestions(query)
    }

    const handleClearAutocomplete = () => {
      clearAutocompleteSuggestions()
    }

    const handleGoHome = () => {
      currentWeather.value = null
      dailyForecast.value = []
      hourlyForecast.value = {}
      error.value = ''
      clearAutocompleteSuggestions()
    }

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
      handleSearch,
      handleRetry,
      handleUnitsChange,
      handleDayChange,
      handleClearRecent,
      handleGetAutocomplete,
      handleClearAutocomplete,
      handleGoHome
    }
  }
}
</script>

<style scoped>
.weather-app {
  min-height: 100vh;
  background: hsl(243, 96%, 9%);
  position: relative;
}

.weather-app::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.main-content {
  position: relative;
  z-index: 1;
  padding: 1rem;
  padding-bottom: 4rem;
  max-width: 1440px;
  margin: 0 auto;
}

.weather-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

@media (min-width: 1024px) {
  .weather-content {
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;
  }
  
  .main-content {
    padding: 1.5rem;
    padding-bottom: 4rem;
  }
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 4rem 2rem;
  text-align: center;
}

.loading-state .loading-icon {
  width: 3rem;
  height: 3rem;
  animation: spin 1s linear infinite;
}

.loading-state p {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.contact-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: hsl(243, 96%, 9%);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.75rem 1rem;
  z-index: 10;
}

.contact-content {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  max-width: 1440px;
  margin: 0 auto;
}

.contact-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.portfolio-link {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 0.75rem;
  color: hsl(28, 100%, 52%);
  text-decoration: none;
  transition: all 0.2s ease;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
}

.portfolio-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: hsl(28, 100%, 45%);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .contact-section {
    padding: 0.5rem 1rem;
  }
  
  .contact-content {
    flex-direction: column;
    gap: 0.125rem;
  }
  
  .contact-text,
  .portfolio-link {
    font-size: 0.7rem;
  }
}
</style>
