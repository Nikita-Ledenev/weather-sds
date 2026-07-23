<script setup lang="ts">
defineProps<{
  message: string;
}>();

defineEmits<{
  retry: [];
}>();
</script>

<template>
  <div class="error" role="alert">
    <span class="error__mark">°</span>
    <p class="error__message">{{ message }}</p>
    <button class="error__retry" type="button" @click="$emit('retry')">Попробовать снова</button>
  </div>
</template>

<style scoped lang="scss">
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 0;
  text-align: center;
}

.error__mark {
  font-family: var(--font-display);
  font-size: 88px;
  line-height: 1;
  color: var(--accent);
}

.error__message {
  max-width: 420px;
  font-size: 17px;
  line-height: 1.55;
}

.error__retry {
  margin-top: 8px;
  padding: 10px 2px;
  border: none;
  border-bottom: 1px solid var(--ink);
  background: transparent;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    color 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    color: var(--accent);
    border-color: var(--accent);
  }
}
</style>
