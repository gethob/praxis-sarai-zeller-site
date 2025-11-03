<script setup>
defineProps({
  credentials: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="timeline">
    <div
      v-for="(item, index) in credentials"
      :key="index"
      class="timeline-item"
    >
      <div class="timeline-item__marker">
        <div class="timeline-item__dot"></div>
        <div
          v-if="index < credentials.length - 1"
          class="timeline-item__line"
        ></div>
      </div>
      <div class="timeline-item__content">
        <div class="timeline-item__year">{{ item.year }}</div>
        <h3 class="timeline-item__title">{{ item.title }}</h3>
        <p v-if="item.description" class="timeline-item__description">
          {{ item.description }}
        </p>
        <ul v-if="item.details" class="timeline-item__details">
          <li v-for="(detail, idx) in item.details" :key="idx">
            {{ detail }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.timeline-item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-6);
  position: relative;
}

.timeline-item__marker {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.timeline-item__dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: var(--color-primary);
  border: 3px solid var(--color-white);
  box-shadow: 0 0 0 3px var(--color-primary);
  z-index: 2;
  flex-shrink: 0;
}

.timeline-item__line {
  width: 2px;
  flex: 1;
  background-color: var(--color-gray-300);
  margin-top: var(--spacing-2);
  min-height: 60px;
}

.timeline-item__content {
  padding-bottom: var(--spacing-4);
}

.timeline-item__year {
  display: inline-block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  background-color: rgba(217, 74, 56, 0.1);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  margin-bottom: var(--spacing-3);
}

.timeline-item__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
  line-height: var(--line-height-tight);
}

.timeline-item__description {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-3);
}

.timeline-item__details {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.timeline-item__details li {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  padding-left: var(--spacing-5);
  position: relative;
  margin: 0;
}

.timeline-item__details li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-primary);
}

/* Responsive */
@media (max-width: 640px) {
  .timeline-item {
    gap: var(--spacing-4);
  }

  .timeline-item__dot {
    width: 12px;
    height: 12px;
  }

  .timeline-item__title {
    font-size: var(--font-size-lg);
  }
}
</style>
