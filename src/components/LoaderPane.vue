<script setup lang="ts">
defineProps<{
  label: string;
}>();
</script>

<template>
  <div class="loader" role="status">
    <div class="loader__track">
      <span class="loader__runner" />
    </div>
    <p class="loader__label">{{ label }}</p>
  </div>
</template>

<style scoped lang="scss">
.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 48px 0;
}

.loader__track {
  position: relative;
  width: min(240px, 60vw);
  height: 1px;
  background: var(--line);
  overflow: visible;
}

.loader__runner {
  position: absolute;
  top: -2px;
  left: 0;
  width: 48px;
  height: 5px;
  border-radius: 3px;
  background: var(--accent);
  animation: sweep 1.1s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate;
}

.loader__label {
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

@keyframes sweep {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(min(240px, 60vw) - 48px));
  }
}
</style>
