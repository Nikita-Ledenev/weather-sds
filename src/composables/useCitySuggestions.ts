import { ref, shallowRef } from 'vue';
import { suggestCities } from '@/api/geocoding';
import type { CitySuggestion } from '@/types/geocoding';

const DEBOUNCE_MS = 300;
const MIN_QUERY_LENGTH = 2;

export function useCitySuggestions() {
  const suggestions = shallowRef<CitySuggestion[]>([]);
  const isOpen = ref(false);

  let timer: ReturnType<typeof setTimeout> | null = null;
  let controller: AbortController | null = null;

  function request(query: string): void {
    cancel();

    const city = query.trim();
    if (city.length < MIN_QUERY_LENGTH) {
      close();
      return;
    }

    timer = setTimeout(async () => {
      const current = new AbortController();
      controller = current;
      try {
        const found = await suggestCities(city, current.signal);
        if (current.signal.aborted) {
          return;
        }
        suggestions.value = found;
        isOpen.value = found.length > 0;
      } catch {
        if (!current.signal.aborted) {
          close();
        }
      }
    }, DEBOUNCE_MS);
  }

  function close(): void {
    cancel();
    isOpen.value = false;
    suggestions.value = [];
  }

  function cancel(): void {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    controller?.abort();
    controller = null;
  }

  return { suggestions, isOpen, request, close };
}
