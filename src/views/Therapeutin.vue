<script setup>
import CredentialsTimeline from '@/components/Timeline/CredentialsTimeline.vue'

const credentials = [
  {
    year: 'Seit 2020',
    title: 'Supervision',
    description: 'Professionelle Supervision für Fachkräfte im psychotherapeutischen und pädagogischen Bereich'
  },
  {
    year: 'Seit 2016',
    title: 'Niederlassung in eigener Praxis',
    description: 'Praxis für Kinder- und Jugendlichenpsychotherapie in Ansbach'
  },
  {
    year: '2015',
    title: 'Approbation als Kinder- und Jugendlichenpsychotherapeutin',
    details: [
      'Approbation durch die Regierung von Oberbayern',
      'Eintrag ins Arztregister',
      'Mitglied der Psychotherapeutenkammer Bayern',
      'Mitglied der Kassenärztlichen Vereinigung Bayerns'
    ]
  },
  {
    year: '2011-2015',
    title: 'Ausbildung zur Kinder- und Jugendlichenpsychotherapeutin',
    description: 'Schwerpunkt Verhaltenstherapie am Institut für Verhaltenstherapie, Verhaltensmedizin und Sexologie in Nürnberg/Fürth'
  },
  {
    year: '2008',
    title: 'Diplom in Erziehungswissenschaften/Pädagogik',
    description: 'Bayerische Julius-Maximilians-Universität zu Würzburg'
  }
]
</script>

<template>
  <div class="therapeutin">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <div class="hero__content">
          <h1 class="hero__title">Über die Therapeutin</h1>
          <p class="hero__subtitle">
            Sarai Zeller
          </p>
        </div>
      </div>
    </section>

    <!-- Profile Section -->
    <section class="profile section">
      <div class="container">
        <div class="profile__grid">
          <!-- Photo -->
          <div class="profile__image">
            <div class="profile__image-wrapper">
              <!-- Placeholder for therapist photo -->
              <div class="profile__image-placeholder">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="90" fill="#F5F5F5"/>
                  <circle cx="100" cy="80" r="30" fill="#D94A38" opacity="0.3"/>
                  <path d="M40 160 Q100 140 160 160 L160 200 L40 200 Z" fill="#D94A38" opacity="0.3"/>
                </svg>
                <p class="profile__image-note">
                  Bild: Sarai Zeller
                </p>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="profile__description">
            <h2 class="profile__title">Qualifikationen</h2>
            <ul class="profile__qualifications">
              <li>Diplom-Pädagogin (Univ.)</li>
              <li>Kinder- und Jugendlichenpsychotherapeutin</li>
              <li>Verhaltenstherapie für Einzelne und Gruppen</li>
              <li>Supervisorin</li>
            </ul>

            <div class="profile__text">
              <p>
                Als approbierte Kinder- und Jugendlichenpsychotherapeutin mit dem
                Schwerpunkt Verhaltenstherapie begleite ich Kinder, Jugendliche,
                junge Erwachsene und ihre Familien professionell und einfühlsam
                auf ihrem Weg.
              </p>
              <p>
                Meine Ausbildung habe ich am renommierten Institut für Verhaltenstherapie,
                Verhaltensmedizin und Sexologie in Nürnberg/Fürth absolviert. Seit 2016
                bin ich in eigener Praxis in Ansbach niedergelassen und seit 2020
                auch als Supervisorin tätig.
              </p>
              <p>
                Ich bin Mitglied der Psychotherapeutenkammer Bayern und der
                Kassenärztlichen Vereinigung Bayerns. In meiner Arbeit lege ich
                besonderen Wert auf eine vertrauensvolle therapeutische Beziehung
                und individuelle, evidenzbasierte Behandlungsansätze.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Credentials Timeline -->
    <section class="credentials section">
      <div class="container">
        <h2 class="section-title">Werdegang</h2>
        <div class="credentials__content">
          <CredentialsTimeline :credentials="credentials" />
        </div>
      </div>
    </section>

    <!-- Approach Section -->
    <section class="approach section">
      <div class="container">
        <div class="approach__content">
          <h2 class="section-title">Mein therapeutischer Ansatz</h2>
          <div class="approach__grid">
            <div class="approach__item">
              <div class="approach__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>
                </svg>
              </div>
              <h3 class="approach__title">Einfühlsam & Professionell</h3>
              <p class="approach__text">
                Eine vertrauensvolle therapeutische Beziehung bildet die Grundlage
                für eine erfolgreiche Therapie.
              </p>
            </div>

            <div class="approach__item">
              <div class="approach__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" fill="currentColor"/>
                </svg>
              </div>
              <h3 class="approach__title">Individuell & Strukturiert</h3>
              <p class="approach__text">
                Jede Therapie wird auf die individuellen Bedürfnisse und Ziele
                der Patient:innen abgestimmt.
              </p>
            </div>

            <div class="approach__item">
              <div class="approach__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.5 3.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z" fill="currentColor"/>
                </svg>
              </div>
              <h3 class="approach__title">Evidenzbasiert</h3>
              <p class="approach__text">
                Meine Arbeit basiert auf wissenschaftlich fundierten Methoden
                der Verhaltenstherapie.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta section">
      <div class="container">
        <div class="cta__card">
          <h2 class="cta__title">Möchten Sie mehr erfahren?</h2>
          <p class="cta__text">
            Ich stehe Ihnen gerne für ein Erstgespräch zur Verfügung.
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
}

.hero__title {
  font-size: var(--font-size-4xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.hero__subtitle {
  font-size: var(--font-size-2xl);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
}

/* Profile Section */
.profile__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: start;
}

@media (min-width: 1024px) {
  .profile__grid {
    grid-template-columns: 1fr 2fr;
  }
}

.profile__image-wrapper {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.profile__image-placeholder {
  background-color: var(--color-gray-100);
  aspect-ratio: 3/4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-8);
}

.profile__image-placeholder svg {
  width: 100%;
  max-width: 200px;
  height: auto;
}

.profile__image-note {
  margin-top: var(--spacing-4);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-style: italic;
}

.profile__title {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-6);
}

.profile__qualifications {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--spacing-8) 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.profile__qualifications li {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  padding-left: var(--spacing-6);
  position: relative;
  margin: 0;
}

.profile__qualifications li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-primary);
}

.profile__text p {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

/* Credentials Section */
.credentials {
  background-color: var(--color-background-alt);
}

.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.credentials__content {
  max-width: 900px;
  margin: 0 auto;
}

/* Approach Section */
.approach__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .approach__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.approach__item {
  text-align: center;
  padding: var(--spacing-6);
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.approach__item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.approach__icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-4);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(217, 74, 56, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
}

.approach__icon svg {
  width: 32px;
  height: 32px;
}

.approach__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-3);
}

.approach__text {
  font-size: var(--font-size-sm);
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
</style>
