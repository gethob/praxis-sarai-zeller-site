<script setup>
import { ref } from 'vue'

const openSection = ref(null)

const sections = [
  {
    id: 'was',
    title: 'Was ist Psychotherapie?',
    content: 'Psychotherapie ist eine professionelle Behandlungsform bei psychischen, emotionalen und psychosomatischen Erkrankungen. Sie bietet einen geschützten Raum, in dem Kinder, Jugendliche und ihre Familien gemeinsam mit der Therapeutin an Lösungen für ihre Probleme arbeiten. Die Verhaltenstherapie fokussiert dabei auf konkrete Verhaltensänderungen und die Entwicklung von Bewältigungsstrategien.'
  },
  {
    id: 'wer',
    title: 'Wer wird behandelt?',
    content: 'In unserer Praxis behandeln wir Kinder, Jugendliche, Heranwachsende und junge Erwachsene bis zum Alter von 21 Jahren. Auch Familien können in die Behandlung einbezogen werden. Die Behandlung wird von allen gesetzlichen und privaten Krankenkassen übernommen.'
  },
  {
    id: 'wann',
    title: 'Wann wird behandelt?',
    content: 'Eine psychotherapeutische Behandlung kann bei verschiedenen psychischen Belastungen und Erkrankungen hilfreich sein:',
    list: [
      'Essstörungen (Anorexie, Bulimie, Adipositas)',
      'Ängste und Phobien',
      'Entwicklungsstörungen',
      'Zwangsstörungen',
      'Pubertätsprobleme und Reifungskrisen',
      'Persönlichkeitsentwicklungsstörungen',
      'Verhaltensstörungen',
      'Ausscheidungsstörungen',
      'Depressionen',
      'Anpassungs- und Belastungsstörungen',
      'Selbstverletzendes Verhalten',
      'Schlafstörungen'
    ]
  },
  {
    id: 'wie',
    title: 'Wie läuft die Therapie ab?',
    content: 'Die Therapie beginnt mit einem Erstgespräch und einer ausführlichen Diagnostik (probatorische Sitzungen). Gemeinsam entwickeln wir einen individuellen Behandlungsplan. Die Therapie kann als Einzeltherapie oder Gruppentherapie stattfinden. Die Häufigkeit und Dauer der Sitzungen wird individuell festgelegt.'
  },
  {
    id: 'kosten',
    title: 'Kostenübernahme',
    content: 'Als Kassenzulassung verfügen wir über einen Vertrag mit allen gesetzlichen Krankenkassen und der Kassenärztlichen Vereinigung Bayerns. Die Kosten für die Psychotherapie werden von Ihrer gesetzlichen oder privaten Krankenversicherung übernommen. Es entstehen Ihnen keine zusätzlichen Kosten.'
  }
]

const toggleSection = (sectionId) => {
  if (openSection.value === sectionId) {
    openSection.value = null
  } else {
    openSection.value = sectionId
  }
}
</script>

<template>
  <div class="therapien">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <div class="hero__content">
          <h1 class="hero__title">Therapieangebote</h1>
          <p class="hero__description">
            Wir wenden in unserer Praxis Psychotherapie bei Kindern, Jugendlichen,
            Heranwachsenden und jungen Erwachsenen in Einzel- und/oder Gruppentherapie an.
          </p>
        </div>
      </div>
    </section>

    <!-- Introduction Section -->
    <section class="intro section">
      <div class="container">
        <div class="intro__content">
          <div class="intro__text">
            <h2 class="intro__title">Verhaltenstherapie für Kinder und Jugendliche</h2>
            <p>
              Als approbierte Kinder- und Jugendlichenpsychotherapeutin biete ich
              professionelle Unterstützung bei psychischen Belastungen und Erkrankungen.
              Der Schwerpunkt meiner Arbeit liegt auf der Verhaltenstherapie, einem
              wissenschaftlich fundierten und wirksamen Behandlungsverfahren.
            </p>
            <p>
              Die Verhaltenstherapie zeichnet sich durch ihre Problemorientierung,
              klare Zielsetzung und konkrete Handlungsansätze aus. Gemeinsam
              erarbeiten wir individuelle Lösungsstrategien für Ihre Herausforderungen.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Accordion Section -->
    <section class="accordion section">
      <div class="container">
        <h2 class="section-title">Häufig gestellte Fragen</h2>
        <div class="accordion__container">
          <div
            v-for="section in sections"
            :key="section.id"
            class="accordion__item"
            :class="{ 'accordion__item--open': openSection === section.id }"
          >
            <button
              class="accordion__header"
              @click="toggleSection(section.id)"
              :aria-expanded="openSection === section.id"
              :aria-controls="`section-${section.id}`"
            >
              <span class="accordion__title">{{ section.title }}</span>
              <span class="accordion__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>
            <Transition name="accordion-content">
              <div
                v-show="openSection === section.id"
                :id="`section-${section.id}`"
                class="accordion__content"
              >
                <div class="accordion__body">
                  <p>{{ section.content }}</p>
                  <ul v-if="section.list" class="accordion__list">
                    <li v-for="(item, index) in section.list" :key="index">
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- Therapy Types Section -->
    <section class="therapy-types section">
      <div class="container">
        <h2 class="section-title">Therapieformen</h2>
        <div class="therapy-types__grid">
          <div class="therapy-card">
            <div class="therapy-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="therapy-card__title">Einzeltherapie</h3>
            <p class="therapy-card__description">
              In der Einzeltherapie arbeiten wir individuell an Ihren persönlichen
              Zielen. Die Therapie bietet einen geschützten Raum für vertrauensvolle
              Gespräche und gezielte Interventionen.
            </p>
          </div>

          <div class="therapy-card">
            <div class="therapy-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="therapy-card__title">Gruppentherapie</h3>
            <p class="therapy-card__description">
              Die Gruppentherapie ermöglicht den Austausch mit Gleichaltrigen
              in ähnlichen Situationen. Soziale Kompetenzen werden gestärkt
              und neue Perspektiven gewonnen.
            </p>
          </div>

          <div class="therapy-card">
            <div class="therapy-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="therapy-card__title">Familientherapie</h3>
            <p class="therapy-card__description">
              Familien werden aktiv in den therapeutischen Prozess einbezogen.
              Gemeinsam werden Kommunikationsmuster verbessert und Lösungen
              für familiäre Herausforderungen entwickelt.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section">
      <div class="container">
        <div class="cta__card">
          <h2 class="cta__title">Haben Sie Fragen zu unserem Therapieangebot?</h2>
          <p class="cta__text">
            Ich berate Sie gerne in einem unverbindlichen Erstgespräch.
          </p>
          <div class="cta__actions">
            <RouterLink to="/termine" class="btn btn--primary">
              Termin vereinbaren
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
/* Hero Section */
.hero {
  background: linear-gradient(135deg, rgba(217, 74, 56, 0.05) 0%, rgba(255, 237, 78, 0.05) 100%);
  padding: var(--spacing-12) 0;
}

.hero__content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.hero__title {
  font-size: var(--font-size-4xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.hero__description {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

/* Introduction Section */
.intro__content {
  max-width: 800px;
  margin: 0 auto;
}

.intro__title {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-6);
}

.intro__text p {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

/* Accordion Section */
.accordion {
  background-color: var(--color-background-alt);
}

.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.accordion__container {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.accordion__item {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: box-shadow var(--transition-base);
}

.accordion__item--open {
  box-shadow: var(--shadow-md);
}

.accordion__header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-6);
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color var(--transition-base);
}

.accordion__header:hover {
  background-color: var(--color-gray-50);
}

.accordion__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  flex: 1;
}

.accordion__icon {
  width: 24px;
  height: 24px;
  color: var(--color-primary);
  transition: transform var(--transition-base);
  flex-shrink: 0;
  margin-left: var(--spacing-4);
}

.accordion__item--open .accordion__icon {
  transform: rotate(180deg);
}

.accordion__content {
  overflow: hidden;
}

.accordion__body {
  padding: 0 var(--spacing-6) var(--spacing-6);
}

.accordion__body p {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-4);
}

.accordion__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.accordion__list li {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  padding-left: var(--spacing-6);
  position: relative;
  margin: 0;
}

.accordion__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-primary);
}

/* Accordion Animation */
.accordion-content-enter-active,
.accordion-content-leave-active {
  transition: all 0.3s ease;
}

.accordion-content-enter-from,
.accordion-content-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Therapy Types Section */
.therapy-types__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .therapy-types__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.therapy-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  text-align: center;
}

.therapy-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.therapy-card__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(217, 74, 56, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
}

.therapy-card__icon svg {
  width: 32px;
  height: 32px;
}

.therapy-card__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.therapy-card__description {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: 0;
}

/* CTA Section */
.cta {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
}

.cta__card {
  text-align: center;
  color: var(--color-white);
  max-width: 700px;
  margin: 0 auto;
}

.cta__title {
  font-size: var(--font-size-3xl);
  color: var(--color-white);
  margin-bottom: var(--spacing-4);
}

.cta__text {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-8);
  opacity: 0.95;
}

.cta__actions {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
  flex-wrap: wrap;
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
  background-color: var(--color-white);
  color: var(--color-primary);
}

.btn--primary:hover {
  background-color: var(--color-gray-100);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn--secondary {
  background-color: transparent;
  color: var(--color-white);
  border-color: var(--color-white);
}

.btn--secondary:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* Responsive */
@media (max-width: 640px) {
  .accordion__title {
    font-size: var(--font-size-lg);
  }
}
</style>
