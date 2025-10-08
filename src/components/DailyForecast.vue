<template>
  <div class="daily-forecast">
    <h3 class="forecast-title">Daily forecast</h3>
    
    <div class="forecast-grid">
      <div 
        v-for="(day, index) in forecast" 
        :key="index"
        class="forecast-day"
      >
        <div class="day-name">{{ day.name }}</div>
        <div class="day-icon">
          <img :src="getWeatherIcon(day.icon)" :alt="day.description" />
        </div>
        <div class="day-temps">
          <span class="high-temp">{{ Math.round(day.maxTemp) }}°</span>
          <span class="low-temp">{{ Math.round(day.minTemp) }}°</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DailyForecast',
  props: {
    forecast: {
      type: Array,
      required: true
    },
    units: {
      type: String,
      default: 'metric'
    }
  },
  setup() {
    const getWeatherIcon = (iconCode) => {
      const iconMap = {
        'sunny': '/assets/images/icon-sunny.webp',
        'partly-cloudy': '/assets/images/icon-partly-cloudy.webp',
        'overcast': '/assets/images/icon-overcast.webp',
        'rain': '/assets/images/icon-rain.webp',
        'drizzle': '/assets/images/icon-drizzle.webp',
        'storm': '/assets/images/icon-storm.webp',
        'snow': '/assets/images/icon-snow.webp',
        'fog': '/assets/images/icon-fog.webp'
      }
      
      return iconMap[iconCode] || iconMap['sunny']
    }

    return {
      getWeatherIcon
    }
  }
}
</script>

<style scoped>
.daily-forecast {
  margin-bottom: 1rem;
}

.forecast-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: hsl(0, 0%, 100%);
  margin: 0 0 1rem 0;
}

.forecast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.forecast-day {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  padding: 0.75rem;
  text-align: center;
  transition: all 0.2s ease;
}

.forecast-day:hover {
  background: hsl(243, 23%, 24%);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.day-name {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.day-icon {
  width: 2rem;
  height: 2rem;
  margin: 0 auto 0.75rem;
}

.day-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.day-temps {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.high-temp {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  color: hsl(0, 0%, 100%);
}

.low-temp {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 768px) {
  .forecast-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
  
  .forecast-day {
    padding: 0.75rem;
  }
  
  .day-icon {
    width: 1.5rem;
    height: 1.5rem;
  }
  
  .day-temps {
    flex-direction: column;
    gap: 0.25rem;
  }
  
  .high-temp,
  .low-temp {
    font-size: 0.875rem;
  }
}
</style>
