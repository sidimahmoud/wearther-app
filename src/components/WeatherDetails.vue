<template>
  <div class="weather-details">
    <div class="detail-card">
      <h4 class="detail-label">Feels Like</h4>
      <p class="detail-value">{{ Math.round(weather.feelsLike) }}°</p>
    </div>
    
    <div class="detail-card">
      <h4 class="detail-label">Humidity</h4>
      <p class="detail-value">{{ weather.humidity }}%</p>
    </div>
    
    <div class="detail-card">
      <h4 class="detail-label">Wind</h4>
      <p class="detail-value">{{ windSpeed }} {{ windUnit }}</p>
    </div>
    
    <div class="detail-card">
      <h4 class="detail-label">Precipitation</h4>
      <p class="detail-value">{{ precipitation }} {{ precipitationUnit }}</p>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'WeatherDetails',
  props: {
    weather: {
      type: Object,
      required: true
    },
    units: {
      type: String,
      default: 'metric'
    }
  },
  setup(props) {
    const windSpeed = computed(() => {
      return Math.round(props.weather.windSpeed)
    })

    const windUnit = computed(() => {
      return props.units === 'metric' ? 'km/h' : 'mph'
    })

    const precipitation = computed(() => {
      return Math.round(props.weather.precipitation)
    })

    const precipitationUnit = computed(() => {
      return 'mm'
    })

    return {
      windSpeed,
      windUnit,
      precipitation,
      precipitationUnit
    }
  }
}
</script>

<style scoped>
.weather-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.detail-card {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  padding: 1rem;
  text-align: center;
  transition: all 0.2s ease;
}

.detail-card:hover {
  background: hsl(243, 23%, 24%);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.detail-label {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-value {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: hsl(0, 0%, 100%);
  margin: 0;
}

@media (max-width: 768px) {
  .weather-details {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }
  
  .detail-card {
    padding: 0.75rem;
  }
  
  .detail-value {
    font-size: 1.25rem;
  }
}
</style>
