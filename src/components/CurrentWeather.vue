<template>
  <div class="current-weather">
    <div class="weather-info">
      <div class="location-info">
        <h3 class="location">{{ weather.location }}</h3>
        <p class="date">{{ formattedDate }}</p>
      </div>
      
      <div class="weather-main">
        <div class="weather-icon">
          <img :src="weatherIcon" :alt="weather.description" />
        </div>
        <div class="temperature">
          {{ Math.round(weather.temperature) }}°
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'CurrentWeather',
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
    const formattedDate = computed(() => {
      const date = new Date(props.weather.time)
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    })

    const weatherIcon = computed(() => {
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
      
      return iconMap[props.weather.icon] || iconMap['sunny']
    })

    return {
      formattedDate,
      weatherIcon
    }
  }
}
</script>

<style scoped>
.current-weather {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
  margin-bottom: 1rem;
}

.current-weather::before {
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

.weather-info {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.location-info {
  flex: 1;
}

.location {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: hsl(0, 0%, 100%);
  margin: 0 0 0.5rem 0;
}

.date {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.weather-main {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.weather-icon {
  width: 4rem;
  height: 4rem;
}

.weather-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.temperature {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 4rem;
  color: hsl(0, 0%, 100%);
  line-height: 1;
}

@media (max-width: 768px) {
  .current-weather {
    padding: 1rem;
  }
  
  .weather-info {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .weather-main {
    align-self: flex-end;
  }
  
  .location {
    font-size: 1.25rem;
  }
  
  .temperature {
    font-size: 3rem;
  }
  
  .weather-icon {
    width: 3rem;
    height: 3rem;
  }
}
</style>
