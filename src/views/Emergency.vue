<script setup>
const emergencyContacts = [
  {
    title: 'Notarzt / Rettungsdienst',
    number: '112',
    description: 'Bei akuten lebensbedrohlichen Notfällen',
    isEmergency: true
  },
  {
    title: 'Ärztlicher Bereitschaftsdienst',
    number: '116 117',
    description: 'Außerhalb der Sprechzeiten bei dringenden, aber nicht lebensbedrohlichen Beschwerden'
  },
  {
    title: 'Telefonseelsorge',
    number: '0800 111 0 111',
    description: 'Kostenlose Beratung bei seelischen Krisen, rund um die Uhr erreichbar',
    alternative: '0800 111 0 222'
  },
  {
    title: 'Kinder- und Jugendtelefon',
    number: '116 111',
    description: 'Montag bis Samstag von 14 bis 20 Uhr, anonym und kostenlos'
  },
  {
    title: 'Elterntelefon',
    number: '0800 111 0 550',
    description: 'Montag bis Freitag von 9 bis 17 Uhr, Dienstag und Donnerstag bis 19 Uhr'
  }
]

const clinics = [
  {
    name: 'Klinik für Psychiatrie, Psychotherapie und Psychosomatik im Kindes- und Jugendalter',
    location: 'Universitätsklinikum Erlangen',
    phone: '09131 85-39122',
    address: 'Schwabachanlage 6+10, 91054 Erlangen'
  },
  {
    name: 'Klinik für Kinder- und Jugendpsychiatrie, Psychosomatik und Psychotherapie',
    location: 'Bezirksklinikum Ansbach',
    phone: '0981 4653-1000',
    address: 'Feuchtwanger Str. 38, 91522 Ansbach'
  }
]
</script>

<template>
  <div class="emergency">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <div class="hero__icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2v-2zm0-6h2v4h-2v-4z" fill="currentColor"/>
          </svg>
        </div>
        <h1 class="hero__title">Notfall & Krisenkontakte</h1>
        <p class="hero__description">
          Wichtige Telefonnummern für Notfälle und Krisensituationen
        </p>
      </div>
    </section>

    <!-- Warning Section -->
    <section class="warning section">
      <div class="container">
        <div class="warning__card">
          <div class="warning__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" fill="currentColor"/>
            </svg>
          </div>
          <div class="warning__content">
            <h2 class="warning__title">Wann zum Notarzt?</h2>
            <p class="warning__text">
              Bei akuten lebensbedrohlichen Situationen wie Selbstmordgedanken mit konkreten Plänen,
              akuter Selbst- oder Fremdgefährdung, schweren Verletzungen oder starken körperlichen
              Symptomen wählen Sie bitte sofort den <strong>Notruf 112</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency Contacts Section -->
    <section class="contacts section">
      <div class="container">
        <h2 class="section-title">Wichtige Telefonnummern</h2>
        <div class="contacts__grid">
          <div
            v-for="contact in emergencyContacts"
            :key="contact.number"
            class="contact-card"
            :class="{ 'contact-card--emergency': contact.isEmergency }"
          >
            <h3 class="contact-card__title">{{ contact.title }}</h3>
            <a
              :href="`tel:${contact.number.replace(/\s/g, '')}`"
              class="contact-card__number"
            >
              {{ contact.number }}
            </a>
            <p v-if="contact.alternative" class="contact-card__alternative">
              Alternative:
              <a :href="`tel:${contact.alternative.replace(/\s/g, '')}`">
                {{ contact.alternative }}
              </a>
            </p>
            <p class="contact-card__description">{{ contact.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Clinics Section -->
    <section class="clinics section">
      <div class="container">
        <h2 class="section-title">Kliniken für Kinder- und Jugendpsychiatrie</h2>
        <div class="clinics__list">
          <div
            v-for="clinic in clinics"
            :key="clinic.name"
            class="clinic-card"
          >
            <h3 class="clinic-card__name">{{ clinic.name }}</h3>
            <p class="clinic-card__location">{{ clinic.location }}</p>
            <div class="clinic-card__contact">
              <div class="clinic-card__item">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="currentColor"/>
                </svg>
                <a :href="`tel:${clinic.phone}`" class="clinic-card__link">
                  {{ clinic.phone }}
                </a>
              </div>
              <div class="clinic-card__item">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                </svg>
                <span>{{ clinic.address }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Resources Section -->
    <section class="resources section">
      <div class="container">
        <h2 class="section-title">Weitere Hilfsangebote</h2>
        <div class="resources__content">
          <div class="resource-item">
            <h3 class="resource-item__title">Online-Beratung</h3>
            <p class="resource-item__text">
              Die Bundeskonferenz für Erziehungsberatung bietet eine kostenlose und
              anonyme Online-Beratung für Jugendliche und Eltern an.
            </p>
            <a
              href="https://www.bke-beratung.de"
              target="_blank"
              rel="noopener noreferrer"
              class="resource-item__link"
            >
              www.bke-beratung.de
            </a>
          </div>

          <div class="resource-item">
            <h3 class="resource-item__title">Hilfetelefon Sexueller Missbrauch</h3>
            <p class="resource-item__text">
              Kostenfreies und anonymes Beratungsangebot für Betroffene, Angehörige
              und Fachkräfte.
            </p>
            <a href="tel:08002255530" class="resource-item__link">
              0800 22 55 530
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact section">
      <div class="container">
        <div class="contact__card">
          <h2 class="contact__title">Unsere Praxis</h2>
          <p class="contact__text">
            Für nicht akute Anliegen erreichen Sie uns während unserer Sprechzeiten.
          </p>
          <div class="contact__actions">
            <RouterLink to="/termine" class="btn btn--primary">
              Sprechzeiten ansehen
            </RouterLink>
            <RouterLink to="/kontakt" class="btn btn--secondary">
              Kontakt aufnehmen
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.hero {
  background: linear-gradient(135deg, rgba(211, 47, 47, 0.1) 0%, rgba(244, 67, 54, 0.05) 100%);
  padding: var(--spacing-12) 0;
  text-align: center;
}

.hero__icon {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-emergency);
  border-radius: 50%;
  color: var(--color-white);
}

.hero__icon svg {
  width: 40px;
  height: 40px;
}

.hero__title {
  font-size: var(--font-size-4xl);
  color: var(--color-emergency);
  margin-bottom: var(--spacing-4);
}

.hero__description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

/* Warning */
.warning__card {
  background-color: rgba(211, 47, 47, 0.1);
  border-left: 4px solid var(--color-emergency);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  display: flex;
  gap: var(--spacing-6);
}

.warning__icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  color: var(--color-emergency);
}

.warning__icon svg {
  width: 100%;
  height: 100%;
}

.warning__title {
  font-size: var(--font-size-2xl);
  color: var(--color-emergency);
  margin-bottom: var(--spacing-3);
}

.warning__text {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-primary);
  margin: 0;
}

/* Contacts */
.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-10);
}

.contacts__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
}

@media (min-width: 768px) {
  .contacts__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.contact-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
  border: 2px solid var(--color-gray-200);
  transition: all var(--transition-base);
}

.contact-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.contact-card--emergency {
  border-color: var(--color-emergency);
  background: linear-gradient(135deg, rgba(211, 47, 47, 0.05) 0%, transparent 100%);
}

.contact-card__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.contact-card__number {
  display: block;
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-emergency);
  text-decoration: none;
  margin-bottom: var(--spacing-2);
  transition: opacity var(--transition-base);
}

.contact-card__number:hover {
  opacity: 0.8;
}

.contact-card__alternative {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-3);
}

.contact-card__alternative a {
  color: var(--color-primary);
  text-decoration: none;
}

.contact-card__description {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Clinics */
.clinics {
  background-color: var(--color-background-alt);
}

.clinics__list {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
}

@media (min-width: 768px) {
  .clinics__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

.clinic-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
}

.clinic-card__name {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
}

.clinic-card__location {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  margin-bottom: var(--spacing-6);
}

.clinic-card__contact {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.clinic-card__item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.clinic-card__item svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--color-primary);
}

.clinic-card__link {
  color: var(--color-primary);
  text-decoration: none;
}

.clinic-card__link:hover {
  text-decoration: underline;
}

/* Resources */
.resources__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .resources__content {
    grid-template-columns: repeat(2, 1fr);
  }
}

.resource-item {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
}

.resource-item__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.resource-item__text {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-4);
}

.resource-item__link {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
}

.resource-item__link:hover {
  text-decoration: underline;
}

/* Contact */
.contact {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
}

.contact__card {
  text-align: center;
  color: var(--color-white);
  max-width: 700px;
  margin: 0 auto;
}

.contact__title {
  font-size: var(--font-size-3xl);
  color: var(--color-white);
  margin-bottom: var(--spacing-4);
}

.contact__text {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-8);
}

.contact__actions {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-4) var(--spacing-6);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  transition: all var(--transition-base);
}

.btn--primary {
  background-color: var(--color-white);
  color: var(--color-primary);
}

.btn--primary:hover {
  background-color: var(--color-gray-100);
}

.btn--secondary {
  background-color: transparent;
  color: var(--color-white);
  border-color: var(--color-white);
}

.btn--secondary:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

@media (max-width: 640px) {
  .warning__card {
    flex-direction: column;
  }
}
</style>
