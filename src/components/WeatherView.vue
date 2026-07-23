<script setup lang="ts">
import { computed } from 'vue';
import WeatherIcon from '@/components/WeatherIcon.vue';
import MetricRow from '@/components/MetricRow.vue';
import type { CurrentWeather } from '@/types/weather';
import {
  capitalize,
  countryName,
  formatTemperature,
  hpaToMmHg,
  windDirection,
} from '@/lib/format';

const props = defineProps<{
  weather: CurrentWeather;
}>();

const temperature = computed(() => formatTemperature(props.weather.temperature));
const description = computed(() => capitalize(props.weather.description));
const country = computed(() => countryName(props.weather.countryCode));

const metrics = computed(() => [
  { label: 'Ощущается как', value: formatTemperature(props.weather.feelsLike) },
  { label: 'Влажность', value: `${props.weather.humidity}%` },
  {
    label: 'Ветер',
    value: `${Math.round(props.weather.windSpeed)} м/с · ${windDirection(props.weather.windDeg)}`,
  },
  { label: 'Давление', value: `${hpaToMmHg(props.weather.pressure)} мм рт. ст.` },
]);
</script>

<template>
  <section class="weather" aria-live="polite">
    <div class="weather__primary">
      <WeatherIcon :icon="weather.icon" class="weather__icon rise" />
      <p class="weather__temp rise">{{ temperature }}</p>
      <p class="weather__summary rise">{{ description }}</p>
    </div>

    <div class="weather__aside">
      <h1 class="weather__city rise">
        {{ weather.city }}<span v-if="country" class="weather__country">, {{ country }}</span>
      </h1>
      <dl class="weather__metrics">
        <MetricRow
          v-for="(metric, index) in metrics"
          :key="metric.label"
          class="rise"
          :style="{ animationDelay: `${0.12 + index * 0.07}s` }"
          :label="metric.label"
          :value="metric.value"
        />
      </dl>
    </div>
  </section>
</template>

<style scoped lang="scss">
.weather {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 40px clamp(40px, 6vw, 96px);
  align-items: center;
}

.weather__primary {
  position: relative;
}

.weather__icon {
  width: clamp(64px, 8vw, 96px);
  height: auto;
  color: var(--accent);
  transition: color 0.8s ease;
}

.weather__temp {
  font-family: var(--font-display);
  font-size: clamp(96px, 16vw, 200px);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.02em;
  animation-delay: 0.06s;
}

.weather__summary {
  margin-top: 8px;
  font-size: clamp(17px, 2vw, 21px);
  color: var(--muted);
  animation-delay: 0.12s;
}

.weather__city {
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-display);
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 500;
  line-height: 1.25;
  animation-delay: 0.1s;
}

.weather__country {
  color: var(--muted);
}

.weather__metrics {
  display: flex;
  flex-direction: column;
}

@media (max-width: 767px) {
  .weather {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .weather__temp {
    font-size: clamp(88px, 26vw, 128px);
  }
}
</style>
