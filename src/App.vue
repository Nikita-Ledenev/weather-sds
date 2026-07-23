<script setup lang="ts">
import { computed, onMounted, watchEffect } from 'vue';
import SearchBar from '@/components/SearchBar.vue';
import WeatherView from '@/components/WeatherView.vue';
import LoaderPane from '@/components/LoaderPane.vue';
import ErrorPane from '@/components/ErrorPane.vue';
import { useWeather } from '@/composables/useWeather';
import { conditionGroup } from '@/lib/conditions';
import { formatLocalTime } from '@/lib/format';

const {
  weather,
  isPending,
  pendingLabel,
  errorMessage,
  hint,
  init,
  locate,
  searchCity,
  searchPlace,
  retry,
} = useWeather();

const condition = computed(() => (weather.value ? conditionGroup(weather.value.icon) : null));

watchEffect(() => {
  const root = document.documentElement;
  if (condition.value) {
    root.setAttribute('data-condition', condition.value);
  } else {
    root.removeAttribute('data-condition');
  }
});

const updatedAt = computed(() =>
  weather.value ? formatLocalTime(weather.value.observedAt, weather.value.timezoneOffset) : '',
);

const viewKey = computed(() =>
  weather.value ? `${weather.value.city}-${weather.value.observedAt}` : '',
);

onMounted(init);
</script>

<template>
  <div class="app">
    <header class="app__header">
      <button
        class="app__brand"
        type="button"
        title="Погода в моём местоположении"
        @click="locate"
      >
        Погода<span class="app__brand-mark">°</span>
      </button>
      <div class="app__controls">
        <SearchBar :busy="isPending" @search="searchCity" @select="searchPlace" />
        <button
          class="app__locate"
          type="button"
          :disabled="isPending"
          aria-label="Погода в моём местоположении"
          title="Моё местоположение"
          @click="locate"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
            <line x1="12" y1="2.5" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="21.5" />
            <line x1="2.5" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="21.5" y2="12" />
          </svg>
        </button>
      </div>
    </header>

    <main class="app__main">
      <Transition name="fade" mode="out-in">
        <LoaderPane v-if="isPending" :label="pendingLabel ?? ''" />
        <WeatherView
          v-else-if="weather"
          :key="viewKey"
          :weather="weather"
        />
        <ErrorPane
          v-else
          :message="errorMessage ?? 'Введите название города, чтобы узнать погоду.'"
          @retry="retry"
        />
      </Transition>
      <p v-if="errorMessage && weather && !isPending" class="app__notice" role="alert">
        {{ errorMessage }}
      </p>
      <p v-else-if="hint && weather && !isPending" class="app__notice app__notice--hint">
        {{ hint }}
      </p>
    </main>

    <footer class="app__footer">
      <span>Данные — OpenWeatherMap</span>
      <span v-if="weather && !isPending">Обновлено: {{ updatedAt }}</span>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 56px);

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 10;
    pointer-events: none;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E");
  }
}

.app__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding: 28px 0 20px;
  border-bottom: 1px solid var(--line);
}

.app__brand {
  padding: 0;
  border: none;
  background: transparent;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.25s ease;

  &:hover {
    color: var(--accent);
  }
}

.app__brand-mark {
  color: var(--accent);
  transition: color 0.8s ease;
}

.app__controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: flex-end;
}

.app__locate {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  padding: 8px;
  border: none;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition:
    color 0.25s ease,
    transform 0.25s ease,
    opacity 0.25s ease;

  &:hover:not(:disabled) {
    color: var(--accent);
    transform: rotate(45deg);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  svg {
    width: 100%;
    height: 100%;
  }
}

.app__main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  padding: 32px 0;
}

.app__notice {
  margin-top: 24px;
  padding: 14px 18px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  font-size: 14px;
  color: var(--muted);

  &--hint {
    border-left-color: var(--line);
  }
}

.app__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding: 20px 0 28px;
  border-top: 1px solid var(--line);
  font-size: 13px;
  color: var(--muted);
}

@media (max-width: 767px) {
  .app__header {
    padding-top: 20px;
  }

  .app__brand {
    font-size: 16px;
  }

  .app__controls {
    flex-basis: 100%;
  }
}
</style>
