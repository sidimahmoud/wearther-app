<template>
  <div class="hourly-forecast">
    <div class="forecast-header">
      <h3 class="forecast-title">Hourly forecast</h3>
      <div class="day-selector">
        <button 
          class="day-button"
          @click="toggleDayDropdown"
          :class="{ active: showDayDropdown }"
        >
          <span>{{ selectedDay }}</span>
          <img src="/assets/images/icon-dropdown.svg" alt="Dropdown" class="dropdown-icon" />
        </button>
        
        <div v-if="showDayDropdown" class="day-dropdown">
          <button 
            v-for="day in availableDays"
            :key="day"
            @click="selectDay(day)"
            :class="{ active: selectedDay === day }"
            class="day-option"
          >
            {{ day }}
          </button>
        </div>
      </div>
    </div>
    
    <div class="hourly-list">
      <div 
        v-for="(hour, index) in currentDayHours" 
        :key="index"
        class="hourly-item"
      >
        <div class="hour-icon">
          <img :src="getWeatherIcon(hour.icon)" :alt="hour.description" />
        </div>
        <div class="hour-time">{{ hour.time }}</div>
        <div class="hour-temp">{{ Math.round(hour.temperature) }}°</div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

export default {
  name: 'HourlyForecast',
  props: {
    forecast: {
      type: Object,
      required: true
    },
    units: {
      type: String,
      default: 'metric'
    }
  },
  emits: ['day-change'],
  setup(props, { emit }) {
    const showDayDropdown = ref(false)
    const selectedDay = ref('')

    const availableDays = computed(() => {
      return Object.keys(props.forecast)
    })

    const currentDayHours = computed(() => {
      return props.forecast[selectedDay.value] || []
    })

    const setInitialDay = () => {
      if (availableDays.value.length > 0) {
        selectedDay.value = availableDays.value[0]
      }
    }

    const toggleDayDropdown = () => {
      showDayDropdown.value = !showDayDropdown.value
    }

    const selectDay = (day) => {
      selectedDay.value = day
      showDayDropdown.value = false
      emit('day-change', day)
    }

    watch(() => props.forecast, () => {
      if (Object.keys(props.forecast).length > 0 && !selectedDay.value) {
        setInitialDay()
      }
    }, { immediate: true })

    const handleClickOutside = (event) => {
      if (!event.target.closest('.day-selector')) {
        showDayDropdown.value = false
      }
    }

    onMounted(() => {
      document.addEventListener('click', handleClickOutside)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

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
      showDayDropdown,
      selectedDay,
      availableDays,
      currentDayHours,
      toggleDayDropdown,
      selectDay,
      getWeatherIcon,
      setInitialDay,
      handleClickOutside
    }
  }
}
</script>

<style scoped>
.hourly-forecast {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1rem;
}

.forecast-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.forecast-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: hsl(0, 0%, 100%);
  margin: 0;
}

.day-selector {
  position: relative;
}

.day-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.day-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.day-button.active {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
}

.dropdown-icon {
  width: 0.75rem;
  height: 0.75rem;
  transition: transform 0.2s ease;
}

.day-button.active .dropdown-icon {
  transform: rotate(180deg);
}

.day-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: hsl(243, 23%, 24%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  padding: 0.5rem 0;
  margin-top: 0.5rem;
  min-width: 120px;
  z-index: 10;
}

.day-option {
  display: block;
  width: 100%;
  padding: 0.5rem 0.75rem;
  background: transparent;
  border: none;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.day-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.day-option.active {
  background: rgba(255, 255, 255, 0.2);
  color: hsl(28, 100%, 52%);
}

.hourly-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 400px;
  overflow-y: auto;
}

.hourly-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.5rem;
  transition: all 0.2s ease;
}

.hourly-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.hour-icon {
  width: 1.5rem;
  height: 1.5rem;
  flex-shrink: 0;
}

.hour-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hour-time {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  min-width: 3rem;
}

.hour-temp {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  color: hsl(0, 0%, 100%);
  margin-left: auto;
}

@media (max-width: 1024px) {
  .hourly-forecast {
    margin-top: 1rem;
  }
}

@media (max-width: 768px) {
  .hourly-forecast {
    padding: 1rem;
  }
  
  .forecast-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .day-selector {
    align-self: flex-end;
  }
  
  .hourly-list {
    max-height: 300px;
  }
  
  .hourly-item {
    padding: 0.5rem;
  }
}
</style>
