<script setup lang="ts">
import { ref, watch } from 'vue';
import { useCitySuggestions } from '@/composables/useCitySuggestions';
import type { CitySuggestion } from '@/types/geocoding';

const props = defineProps<{
  busy: boolean;
}>();

const emit = defineEmits<{
  search: [query: string];
  select: [place: CitySuggestion];
}>();

const { suggestions, isOpen, request, close } = useCitySuggestions();

const query = ref('');
const activeIndex = ref(-1);

watch(suggestions, () => {
  activeIndex.value = -1;
});

function onInput(): void {
  request(query.value);
}

function move(step: number): void {
  const total = suggestions.value.length;
  if (!total || !isOpen.value) {
    return;
  }
  activeIndex.value = (activeIndex.value + step + total) % total;
}

function pick(place: CitySuggestion): void {
  if (props.busy) {
    return;
  }
  emit('select', place);
  query.value = '';
  close();
}

function submit(): void {
  const active = suggestions.value[activeIndex.value];
  if (active) {
    pick(active);
    return;
  }
  if (props.busy || !query.value.trim()) {
    return;
  }
  emit('search', query.value);
  query.value = '';
  close();
}

function meta(place: CitySuggestion): string {
  return [place.region, place.country].filter(Boolean).join(', ');
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="submit">
    <div class="search__field">
      <input
        v-model="query"
        class="search__input"
        type="text"
        name="city"
        placeholder="Найти город…"
        autocomplete="off"
        spellcheck="false"
        role="combobox"
        aria-label="Название города"
        :aria-expanded="isOpen"
        aria-autocomplete="list"
        aria-controls="city-options"
        enterkeyhint="search"
        @input="onInput"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.esc="close"
        @blur="close"
      />
      <button
        class="search__submit"
        type="submit"
        :disabled="busy || !query.trim()"
        aria-label="Найти"
      >
        →
      </button>
    </div>

    <Transition name="fade">
      <ul v-if="isOpen" id="city-options" class="search__list" role="listbox">
        <li
          v-for="(place, index) in suggestions"
          :key="place.id"
          class="search__option"
          :class="{ 'search__option--active': index === activeIndex }"
          role="option"
          :aria-selected="index === activeIndex"
          @mousedown.prevent
          @mousemove="activeIndex = index"
          @click="pick(place)"
        >
          <span class="search__option-name">{{ place.name }}</span>
          <span v-if="meta(place)" class="search__option-meta">{{ meta(place) }}</span>
        </li>
      </ul>
    </Transition>
  </form>
</template>

<style scoped lang="scss">
.search {
  position: relative;
  flex: 1;
  min-width: 220px;
  max-width: 360px;
}

.search__field {
  display: flex;
  align-items: center;
  gap: 4px;
  border-bottom: 1px solid var(--line);
  transition: border-color 0.25s ease;

  &:focus-within {
    border-color: var(--accent);
  }
}

.search__input {
  flex: 1;
  min-width: 0;
  padding: 10px 0;
  border: none;
  background: transparent;
  font-size: 15px;
  outline: none;

  &::placeholder {
    color: var(--muted);
  }
}

.search__submit {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  font-size: 20px;
  line-height: 1;
  color: var(--accent);
  cursor: pointer;
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;

  &:hover:not(:disabled) {
    transform: translateX(4px);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
}

.search__list {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 5;
  margin: 0;
  padding: 4px 0;
  list-style: none;
  background: var(--paper);
  border: 1px solid var(--line);
  box-shadow: 0 12px 32px rgba(33, 29, 22, 0.1);
}

.search__option {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 10px 16px;
  cursor: pointer;
  border-left: 2px solid transparent;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &--active {
    background: rgba(33, 29, 22, 0.05);
    border-left-color: var(--accent);
  }
}

.search__option-name {
  font-weight: 500;
}

.search__option-meta {
  font-size: 13px;
  color: var(--muted);
}

@media (max-width: 767px) {
  .search {
    max-width: none;
    flex-basis: 100%;
  }
}
</style>
