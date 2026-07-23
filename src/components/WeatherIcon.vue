<script setup lang="ts">
import { computed } from 'vue';
import { conditionGroup } from '@/lib/conditions';

const props = defineProps<{
  icon: string;
}>();

const group = computed(() => conditionGroup(props.icon));
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <g v-if="group === 'clear-day'">
      <circle cx="24" cy="24" r="9" />
      <line x1="24" y1="6" x2="24" y2="11" />
      <line x1="24" y1="37" x2="24" y2="42" />
      <line x1="6" y1="24" x2="11" y2="24" />
      <line x1="37" y1="24" x2="42" y2="24" />
      <line x1="11.3" y1="11.3" x2="14.8" y2="14.8" />
      <line x1="33.2" y1="33.2" x2="36.7" y2="36.7" />
      <line x1="36.7" y1="11.3" x2="33.2" y2="14.8" />
      <line x1="14.8" y1="33.2" x2="11.3" y2="36.7" />
    </g>

    <g v-else-if="group === 'clear-night'">
      <path d="M28 7a15 15 0 1 0 13 22.5A13.5 13.5 0 0 1 28 7z" />
    </g>

    <g v-else-if="group === 'partly-day'">
      <circle cx="16" cy="14" r="5.5" />
      <line x1="16" y1="3" x2="16" y2="6" />
      <line x1="5" y1="14" x2="8" y2="14" />
      <line x1="8.2" y1="6.2" x2="10.3" y2="8.3" />
      <line x1="23.8" y1="6.2" x2="21.7" y2="8.3" />
      <path d="M20 40h14a7 7 0 0 0 1-13.9 10 10 0 0 0-19.3-1.8A6 6 0 0 0 20 40z" />
    </g>

    <g v-else-if="group === 'partly-night'">
      <path d="M17 4a8.5 8.5 0 1 0 8 12.5A8 8 0 0 1 17 4z" />
      <path d="M20 40h14a7 7 0 0 0 1-13.9 10 10 0 0 0-19.3-1.8A6 6 0 0 0 20 40z" />
    </g>

    <g v-else-if="group === 'clouds'">
      <path d="M29 8.5a7 7 0 0 1 12.8 2.6" />
      <path d="M15 40h17a8.5 8.5 0 0 0 1.3-16.9 12.5 12.5 0 0 0-24-2.2A7.5 7.5 0 0 0 15 40z" />
    </g>

    <g v-else-if="group === 'drizzle'">
      <path d="M15 32h17a8.5 8.5 0 0 0 1.3-16.9 12.5 12.5 0 0 0-24-2.2A7.5 7.5 0 0 0 15 32z" />
      <line x1="16" y1="37" x2="15" y2="40" />
      <line x1="24" y1="37" x2="23" y2="40" />
      <line x1="32" y1="37" x2="31" y2="40" />
      <line x1="20" y1="42" x2="19" y2="45" />
      <line x1="28" y1="42" x2="27" y2="45" />
    </g>

    <g v-else-if="group === 'rain'">
      <path d="M15 32h17a8.5 8.5 0 0 0 1.3-16.9 12.5 12.5 0 0 0-24-2.2A7.5 7.5 0 0 0 15 32z" />
      <line x1="17" y1="37" x2="14.5" y2="44" />
      <line x1="25" y1="37" x2="22.5" y2="44" />
      <line x1="33" y1="37" x2="30.5" y2="44" />
    </g>

    <g v-else-if="group === 'thunder'">
      <path d="M15 32h17a8.5 8.5 0 0 0 1.3-16.9 12.5 12.5 0 0 0-24-2.2A7.5 7.5 0 0 0 15 32z" />
      <polyline points="25 34 20.5 41 26.5 41 22 47" />
    </g>

    <g v-else-if="group === 'snow'">
      <path d="M15 32h17a8.5 8.5 0 0 0 1.3-16.9 12.5 12.5 0 0 0-24-2.2A7.5 7.5 0 0 0 15 32z" />
      <g stroke-width="1.8">
        <line x1="16" y1="37.5" x2="16" y2="43.5" />
        <line x1="13.4" y1="39" x2="18.6" y2="42" />
        <line x1="13.4" y1="42" x2="18.6" y2="39" />
        <line x1="31" y1="37.5" x2="31" y2="43.5" />
        <line x1="28.4" y1="39" x2="33.6" y2="42" />
        <line x1="28.4" y1="42" x2="33.6" y2="39" />
      </g>
    </g>

    <g v-else>
      <line x1="10" y1="16" x2="38" y2="16" />
      <line x1="6" y1="24" x2="34" y2="24" />
      <line x1="14" y1="32" x2="42" y2="32" />
      <line x1="10" y1="40" x2="31" y2="40" />
    </g>
  </svg>
</template>
