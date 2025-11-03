<script setup>
import { RouterLink } from 'vue-router'
import ServiceCard from '@/components/Cards/ServiceCard.vue'

const services = [
  {
    title: 'Therapieangebote',
    description: 'Verhaltenstherapie für Kinder, Jugendliche und junge Erwachsene in Einzel- und Gruppentherapie',
    icon: 'therapy',
    link: '/therapien',
    variant: 'primary'
  },
  {
    title: 'Über die Therapeutin',
    description: 'Diplom-Pädagogin und Kinder- und Jugendlichenpsychotherapeutin mit langjähriger Erfahrung',
    icon: 'person',
    link: '/therapeutin',
    variant: 'default'
  },
  {
    title: 'Praxisräume',
    description: 'Moderne, freundliche Räumlichkeiten in zentraler Lage in Ansbach',
    icon: 'location',
    link: '/raeumlichkeiten',
    variant: 'default'
  },
  {
    title: 'Termine',
    description: 'Informationen zu Sprechzeiten und Terminvereinbarung',
    icon: 'calendar',
    link: '/termine',
    variant: 'default'
  },
  {
    title: 'Kontakt',
    description: 'Nehmen Sie Kontakt mit uns auf – wir sind für Sie da',
    icon: 'contact',
    link: '/kontakt',
    variant: 'default'
  },
  {
    title: 'Notfall',
    description: 'Wichtige Notfallnummern und Krisenkontakte für akute Situationen',
    icon: 'emergency',
    link: '/notfall',
    variant: 'emergency'
  }
]
</script>

<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero__container container">
        <div class="hero__content">
          <h1 class="hero__title">
            Praxis Sarai Zeller
          </h1>
          <h2 class="hero__subtitle">
            Kinder- und Jugendlichenpsychotherapie
          </h2>
          <p class="hero__description">
            Ihre Praxis für Verhaltenstherapie bei Kindern, Jugendlichen,
            jungen Erwachsenen und Familien & Supervision
          </p>
          <div class="hero__actions">
            <RouterLink to="/termine" class="btn btn--primary">
              Termin vereinbaren
            </RouterLink>
            <RouterLink to="/therapeutin" class="btn btn--secondary">
              Über mich
            </RouterLink>
          </div>
        </div>
        <div class="hero__image">
          <div class="hero__image-placeholder">
            <!-- Placeholder for therapist image or practice logo -->
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" fill="#D94A38" opacity="0.1"/>
              <circle cx="100" cy="100" r="60" fill="#D94A38" opacity="0.2"/>
              <circle cx="100" cy="100" r="40" fill="#D94A38" opacity="0.3"/>
              <!-- Bird icon -->
              <path d="M100 70 L110 90 L100 85 L90 90 Z" fill="#D94A38"/>
              <circle cx="95" cy="80" r="3" fill="#FFED4E"/>
              <circle cx="105" cy="80" r="3" fill="#FFED4E"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- Welcome Section -->
    <section class="welcome section">
      <div class="container">
        <div class="welcome__content">
          <h2 class="section-title">Herzlich willkommen</h2>
          <div class="welcome__text">
            <p>
              In meiner Praxis biete ich professionelle psychotherapeutische Unterstützung
              für Kinder, Jugendliche, junge Erwachsene und Familien. Als approbierte
              Kinder- und Jugendlichenpsychotherapeutin mit dem Schwerpunkt Verhaltenstherapie
              begleite ich Sie kompetent und einfühlsam auf Ihrem Weg.
            </p>
            <p>
              Ob Einzeltherapie, Gruppentherapie oder Supervision – ich arbeite mit Ihnen
              gemeinsam an Lösungen für Ihre individuellen Herausforderungen. Die Praxis
              befindet sich in zentraler Lage in Ansbach und ist gut erreichbar.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="services section">
      <div class="container">
        <h2 class="section-title">Unsere Angebote & Informationen</h2>
        <div class="services__grid">
          <ServiceCard
            v-for="service in services"
            :key="service.title"
            :title="service.title"
            :description="service.description"
            :icon="service.icon"
            :link="service.link"
            :variant="service.variant"
          />
        </div>
      </div>
    </section>

    <!-- Quick Contact Section -->
    <section class="quick-contact section">
      <div class="container">
        <div class="quick-contact__card">
          <div class="quick-contact__content">
            <h2 class="quick-contact__title">Sie haben Fragen?</h2>
            <p class="quick-contact__text">
              Ich stehe Ihnen gerne zur Verfügung. Kontaktieren Sie mich für
              weitere Informationen oder zur Terminvereinbarung.
            </p>
          </div>
          <div class="quick-contact__info">
            <div class="contact-item">
              <svg class="contact-item__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="currentColor"/>
              </svg>
              <div>
                <div class="contact-item__label">Telefon</div>
                <a href="tel:+4998148749960" class="contact-item__value">
                  0981 - 48749960
                </a>
              </div>
            </div>
            <div class="contact-item">
              <svg class="contact-item__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
              </svg>
              <div>
                <div class="contact-item__label">E-Mail</div>
                <a href="mailto:kontakt@praxis-ansbach.de" class="contact-item__value">
                  kontakt@praxis-ansbach.de
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero {
  background: linear-gradient(135deg, rgba(217, 74, 56, 0.05) 0%, rgba(255, 237, 78, 0.05) 100%);
  padding: var(--spacing-16) 0;
}

@media (min-width: 768px) {
  .hero {
    padding: var(--spacing-20) 0;
  }
}

.hero__container {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  align-items: center;
}

@media (min-width: 1024px) {
  .hero__container {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-12);
  }
}

.hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.hero__title {
  font-size: var(--font-size-4xl);
  color: var(--color-primary);
  margin-bottom: 0;
  line-height: 1.1;
}

@media (min-width: 768px) {
  .hero__title {
    font-size: var(--font-size-5xl);
  }
}

.hero__subtitle {
  font-size: var(--font-size-2xl);
  color: var(--color-text-primary);
  font-weight: var(--font-weight-medium);
  margin-bottom: 0;
}

.hero__description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: 0;
}

.hero__actions {
  display: flex;
  gap: var(--spacing-4);
  flex-wrap: wrap;
}

.hero__image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero__image-placeholder {
  width: 100%;
  max-width: 300px;
  aspect-ratio: 1;
}

.hero__image-placeholder svg {
  width: 100%;
  height: 100%;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-4) var(--spacing-6);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  border: 2px solid transparent;
}

.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn--primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn--secondary {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--secondary:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}

/* Welcome Section */
.welcome {
  background-color: var(--color-white);
}

.welcome__content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-8);
}

.welcome__text {
  text-align: left;
}

.welcome__text p {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

/* Services Grid */
.services {
  background-color: var(--color-background-alt);
}

.services__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
}

@media (min-width: 768px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-8);
  }
}

/* Quick Contact Section */
.quick-contact {
  background-color: var(--color-white);
}

.quick-contact__card {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-radius: var(--radius-lg);
  padding: var(--spacing-10);
  color: var(--color-white);
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 1024px) {
  .quick-contact__card {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}

.quick-contact__title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-4);
  color: var(--color-white);
}

.quick-contact__text {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  margin-bottom: 0;
  opacity: 0.95;
}

.quick-contact__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.contact-item {
  display: flex;
  gap: var(--spacing-4);
  align-items: flex-start;
  background-color: rgba(255, 255, 255, 0.1);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  backdrop-filter: blur(10px);
}

.contact-item__icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  color: var(--color-white);
}

.contact-item__label {
  font-size: var(--font-size-sm);
  opacity: 0.9;
  margin-bottom: var(--spacing-1);
}

.contact-item__value {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-white);
  text-decoration: none;
  transition: opacity var(--transition-base);
}

.contact-item__value:hover {
  opacity: 0.8;
}
</style>
