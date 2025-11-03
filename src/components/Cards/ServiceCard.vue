<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: 'default'
  },
  link: {
    type: String,
    required: true
  },
  variant: {
    type: String,
    default: 'default', // default, primary, emergency
    validator: (value) => ['default', 'primary', 'emergency'].includes(value)
  }
})
</script>

<template>
  <RouterLink
    :to="link"
    class="service-card"
    :class="`service-card--${variant}`"
  >
    <div class="service-card__icon" v-if="icon">
      <div class="icon" :class="`icon--${icon}`">
        <!-- Icon SVGs -->
        <svg v-if="icon === 'therapy'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/>
          <path d="M12 6c-3.31 0-6 2.69-6 6 0 1.01.25 1.97.7 2.8L12 9.5l5.3 5.3c.45-.83.7-1.79.7-2.8 0-3.31-2.69-6-6-6z" fill="currentColor"/>
        </svg>
        <svg v-else-if="icon === 'person'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
        </svg>
        <svg v-else-if="icon === 'location'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
        </svg>
        <svg v-else-if="icon === 'calendar'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="currentColor"/>
        </svg>
        <svg v-else-if="icon === 'contact'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
        </svg>
        <svg v-else-if="icon === 'emergency'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2v-2zm0-6h2v4h-2v-4z" fill="currentColor"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
        </svg>
      </div>
    </div>

    <div class="service-card__content">
      <h3 class="service-card__title">{{ title }}</h3>
      <p class="service-card__description">{{ description }}</p>
    </div>

    <div class="service-card__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 6L16 12L10 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  </RouterLink>
</template>

<style scoped>
.service-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  text-decoration: none;
  transition: all var(--transition-base);
  border: 2px solid transparent;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.service-card:focus-visible {
  outline: none;
  border-color: var(--color-primary);
}

.service-card--primary {
  background: linear-gradient(135deg, rgba(217, 74, 56, 0.05) 0%, rgba(255, 237, 78, 0.05) 100%);
}

.service-card--emergency {
  background-color: rgba(211, 47, 47, 0.05);
  border-color: var(--color-emergency);
}

.service-card--emergency:hover {
  background-color: rgba(211, 47, 47, 0.1);
}

.service-card__icon {
  flex-shrink: 0;
}

.icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background-color: var(--color-primary);
  color: var(--color-white);
  transition: transform var(--transition-base);
}

.service-card:hover .icon {
  transform: scale(1.1);
}

.icon--emergency {
  background-color: var(--color-emergency);
}

.icon svg {
  width: 24px;
  height: 24px;
}

.service-card__content {
  flex: 1;
  min-width: 0;
}

.service-card__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
}

.service-card__description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: 0;
}

.service-card__arrow {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  color: var(--color-primary);
  opacity: 0.5;
  transition: all var(--transition-base);
}

.service-card:hover .service-card__arrow {
  opacity: 1;
  transform: translateX(4px);
}

.service-card--emergency .service-card__arrow {
  color: var(--color-emergency);
}

/* Responsive */
@media (max-width: 640px) {
  .service-card {
    padding: var(--spacing-4);
    gap: var(--spacing-3);
  }

  .icon {
    width: 40px;
    height: 40px;
  }

  .icon svg {
    width: 20px;
    height: 20px;
  }

  .service-card__title {
    font-size: var(--font-size-lg);
  }

  .service-card__description {
    font-size: var(--font-size-xs);
  }
}
</style>
