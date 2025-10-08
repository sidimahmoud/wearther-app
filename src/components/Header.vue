<template>
  <header class="header">
    <div class="logo" @click="goToHome">
      <img src="/assets/images/icon-sunny.webp" alt="Sidi Weather" class="logo-icon" />
      <h1 class="logo-text">Sidi Weather</h1>
    </div>
    
    <div class="units-selector">
      <button 
        class="units-button"
        @click="toggleUnitsDropdown"
        :class="{ active: showUnitsDropdown }"
      >
        <img src="/assets/images/icon-units.svg" alt="Units" class="units-icon" />
        <span>Units</span>
        <img src="/assets/images/icon-dropdown.svg" alt="Dropdown" class="dropdown-icon" />
      </button>
      
      <div v-if="showUnitsDropdown" class="units-dropdown">
        <button 
          @click="selectUnits('metric')"
          :class="{ active: units === 'metric' }"
          class="units-option"
        >
          Metric
        </button>
        <button 
          @click="selectUnits('imperial')"
          :class="{ active: units === 'imperial' }"
          class="units-option"
        >
          Imperial
        </button>
      </div>
    </div>
  </header>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'Header',
  props: {
    units: {
      type: String,
      default: 'metric'
    }
  },
  emits: ['units-change', 'go-home'],
  setup(props, { emit }) {
    const showUnitsDropdown = ref(false)

    const toggleUnitsDropdown = () => {
      showUnitsDropdown.value = !showUnitsDropdown.value
    }

    const selectUnits = (newUnits) => {
      emit('units-change', newUnits)
      showUnitsDropdown.value = false
    }

    const goToHome = () => {
      emit('go-home')
    }

    return {
      showUnitsDropdown,
      toggleUnitsDropdown,
      selectUnits,
      goToHome
    }
  }
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  margin-bottom: 1rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.logo:hover {
  opacity: 0.8;
  transform: scale(1.02);
}

.logo-icon {
  width: 3rem;
  height: 3rem;
}

.logo-text {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: hsl(0, 0%, 100%);
  margin: 0;
}

.units-selector {
  position: relative;
}

.units-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.units-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

.units-button.active {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
}

.units-icon,
.dropdown-icon {
  width: 1rem;
  height: 1rem;
}

.dropdown-icon {
  transition: transform 0.2s ease;
}

.units-button.active .dropdown-icon {
  transform: rotate(180deg);
}

.units-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: hsl(243, 27%, 20%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  padding: 0.5rem 0;
  margin-top: 0.5rem;
  min-width: 120px;
  z-index: 10;
}

.units-option {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.units-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.units-option.active {
  background: rgba(255, 255, 255, 0.2);
  color: hsl(28, 100%, 52%);
}

@media (max-width: 768px) {
  .header {
    padding: 0.75rem 0;
    margin-bottom: 1rem;
  }
  
  .logo-text {
    font-size: 1.25rem;
  }
  
  .units-button {
    padding: 0.5rem 0.75rem;
    font-size: 0.875rem;
  }
}
</style>
