<template>
  <section class="search-section">
    <h2 class="search-title">How's the sky looking today?</h2>
    
    <div class="search-container">
      <div class="search-input-wrapper">
        <img src="/assets/images/icon-search.svg" alt="Search" class="search-icon" />
        <input
          v-model="searchQuery"
          @input="handleInput"
          @keyup.enter="handleSearch"
          @focus="handleFocus"
          @blur="handleBlur"
          type="text"
          placeholder="Search for a place..."
          class="search-input"
          :disabled="loading"
        />
        
        <div v-if="showAutocomplete && autocompleteSuggestions.length > 0" class="autocomplete-dropdown">
          <div 
            v-for="(suggestion, index) in autocompleteSuggestions" 
            :key="index"
            @mousedown="selectSuggestion(suggestion)"
            class="autocomplete-item"
          >
            <div class="suggestion-name">{{ suggestion.name }}</div>
            <div class="suggestion-location">{{ suggestion.country }}{{ suggestion.admin1 ? `, ${suggestion.admin1}` : '' }}</div>
          </div>
        </div>
        
        <div v-if="autocompleteLoading" class="autocomplete-loading">
          <img src="/assets/images/icon-loading.svg" alt="Loading" class="loading-icon" />
          <span>Searching...</span>
        </div>
      </div>
      <button 
        @click="handleSearch"
        :disabled="loading || !searchQuery.trim()"
        class="search-button"
      >
        <img v-if="loading" src="/assets/images/icon-loading.svg" alt="Loading" class="loading-icon" />
        <span v-else>Search</span>
      </button>
    </div>
    
    <div v-if="error" class="error-message">
      <img src="/assets/images/icon-error.svg" alt="Error" class="error-icon" />
      <span>{{ error }}</span>
      <button @click="retrySearch" class="retry-button">
        <img src="/assets/images/icon-retry.svg" alt="Retry" class="retry-icon" />
        Retry
      </button>
    </div>
    
    <div v-if="!loading && !error && !hasSearched" class="search-suggestions">
      <div v-if="recentSearches && recentSearches.length > 0" class="recent-searches">
        <div class="suggestion-header">
          <p class="suggestion-text">Recent searches</p>
          <button @click="clearRecentSearches" class="clear-button">Clear</button>
        </div>
        <div class="suggestion-buttons">
          <button 
            v-for="(search, index) in recentSearches" 
            :key="index"
            @click="searchSuggestion(search)" 
            class="suggestion-button recent-button"
          >
            {{ search }}
          </button>
        </div>
      </div>
      
      <div class="default-suggestions">
        <p class="suggestion-text">Try searching for a city like:</p>
        <div class="suggestion-buttons">
          <button @click="searchSuggestion('London')" class="suggestion-button">London</button>
          <button @click="searchSuggestion('New York')" class="suggestion-button">New York</button>
          <button @click="searchSuggestion('Tokyo')" class="suggestion-button">Tokyo</button>
          <button @click="searchSuggestion('Berlin')" class="suggestion-button">Berlin</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'SearchSection',
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    },
    hasSearched: {
      type: Boolean,
      default: false
    },
    recentSearches: {
      type: Array,
      default: () => []
    },
    autocompleteSuggestions: {
      type: Array,
      default: () => []
    },
    autocompleteLoading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['search', 'retry', 'clear-recent', 'get-autocomplete', 'clear-autocomplete'],
  setup(props, { emit }) {
    const searchQuery = ref('')
    const showAutocomplete = ref(false)
    let inputTimeout = null

    const handleInput = () => {
      if (inputTimeout) {
        clearTimeout(inputTimeout)
      }
      
      inputTimeout = setTimeout(() => {
        if (searchQuery.value.trim().length >= 2) {
          emit('get-autocomplete', searchQuery.value.trim())
        } else {
          emit('clear-autocomplete')
        }
      }, 300)
    }

    const handleFocus = () => {
      showAutocomplete.value = true
      if (searchQuery.value.trim().length >= 2) {
        emit('get-autocomplete', searchQuery.value.trim())
      }
    }

    const handleBlur = () => {
      setTimeout(() => {
        showAutocomplete.value = false
      }, 200)
    }

    const handleSearch = () => {
      if (searchQuery.value.trim() && !props.loading) {
        emit('search', searchQuery.value.trim())
        showAutocomplete.value = false
      }
    }

    const retrySearch = () => {
      if (searchQuery.value.trim()) {
        emit('search', searchQuery.value.trim())
        showAutocomplete.value = false
      }
    }

    const searchSuggestion = (suggestion) => {
      searchQuery.value = suggestion
      emit('search', suggestion)
      showAutocomplete.value = false
    }

    const selectSuggestion = (suggestion) => {
      searchQuery.value = suggestion.displayName
      emit('search', suggestion.displayName)
      showAutocomplete.value = false
    }

    const clearRecentSearches = () => {
      emit('clear-recent')
    }

    return {
      searchQuery,
      showAutocomplete,
      handleInput,
      handleFocus,
      handleBlur,
      handleSearch,
      retrySearch,
      searchSuggestion,
      selectSuggestion,
      clearRecentSearches
    }
  }
}
</script>

<style scoped>
.search-section {
  text-align: center;
  margin-bottom: 1.5rem;
}

.search-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  color: hsl(0, 0%, 100%);
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.search-container {
  display: flex;
  gap: 1rem;
  max-width: 600px;
  margin: 0 auto;
}

.search-input-wrapper {
  position: relative;
  flex: 1;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  opacity: 0.6;
}

.search-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.75rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.search-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.15);
}

.search-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.search-button {
  padding: 1rem 2rem;
  background: hsl(28, 100%, 52%);
  border: none;
  border-radius: 0.75rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.search-button:hover:not(:disabled) {
  background: hsl(28, 100%, 45%);
  transform: translateY(-1px);
}

.search-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.loading-icon {
  width: 1.25rem;
  height: 1.25rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.error-message {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 0.5rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
}

.error-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.retry-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: hsl(28, 100%, 52%);
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-left: 1rem;
}

.retry-button:hover {
  background: hsl(28, 100%, 45%);
  transform: translateY(-1px);
}

.retry-icon {
  width: 1rem;
  height: 1rem;
}

.search-suggestions {
  margin-top: 1rem;
  text-align: center;
}

.recent-searches {
  margin-bottom: 1.5rem;
}

.suggestion-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.suggestion-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.clear-button {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.375rem;
  padding: 0.375rem 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.clear-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
  color: hsl(0, 0%, 100%);
}

.suggestion-buttons {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.suggestion-button {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  color: hsl(0, 0%, 100%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.suggestion-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}

.recent-button {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.recent-button:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.4);
}

.autocomplete-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: hsl(243, 27%, 20%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.75rem;
  margin-top: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.autocomplete-item {
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.autocomplete-item:last-child {
  border-bottom: none;
}

.autocomplete-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.suggestion-name {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  color: hsl(0, 0%, 100%);
  margin-bottom: 0.25rem;
}

.suggestion-location {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
}

.autocomplete-loading {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: hsl(243, 27%, 20%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.75rem;
  margin-top: 0.5rem;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  z-index: 20;
}

.autocomplete-loading .loading-icon {
  width: 1rem;
  height: 1rem;
  animation: spin 1s linear infinite;
}

.autocomplete-loading span {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
}

@media (max-width: 768px) {
  .search-title {
    font-size: 1.75rem;
    margin-bottom: 1rem;
  }
  
  .search-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .search-button {
    padding: 0.875rem 1.5rem;
  }
  
  .suggestion-buttons {
    gap: 0.5rem;
  }
  
  .suggestion-button {
    padding: 0.375rem 0.75rem;
    font-size: 0.8rem;
  }
}
</style>
