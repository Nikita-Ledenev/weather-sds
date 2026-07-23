<script setup lang="ts">
defineProps<{
  label: string;
  value: string;
}>();
</script>

<template>
  <div class="metric">
    <dt class="metric__label">{{ label }}</dt>
    <dd class="metric__value">{{ value }}</dd>
  </div>
</template>

<style scoped lang="scss">
.metric {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);

  &:last-child {
    border-bottom: none;
  }
}

.metric__label {
  font-size: 14px;
  color: var(--muted);
}

.metric__value {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
</style>
