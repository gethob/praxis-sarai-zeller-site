<script setup>
// Appointments view
</script>

<template>
  <div class="appointments">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <h1 class="hero__title">Termine</h1>
        <p class="hero__description">
          Informationen zur Terminvereinbarung und unseren Sprechzeiten
        </p>
      </div>
    </section>

    <!-- Office Hours Section -->
    <section class="office-hours section">
      <div class="container">
        <div class="office-hours__content">
          <h2 class="section-title">Sekretariat</h2>
          <p class="office-hours__subtitle">
            Für Terminregelung, alle Anfragen und Informationen
          </p>

          <div class="schedule">
            <div class="schedule__item">
              <div class="schedule__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="currentColor"/>
                </svg>
              </div>
              <div class="schedule__details">
                <div class="schedule__day">Montag</div>
                <div class="schedule__time">10:00 - 12:00 Uhr</div>
              </div>
            </div>

            <div class="schedule__item">
              <div class="schedule__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="currentColor"/>
                </svg>
              </div>
              <div class="schedule__details">
                <div class="schedule__day">Mittwoch</div>
                <div class="schedule__time">14:00 - 16:00 Uhr</div>
              </div>
            </div>
          </div>

          <div class="voicemail">
            <svg class="voicemail__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z" fill="currentColor"/>
            </svg>
            <p class="voicemail__text">
              Außerhalb dieser Zeiten ist ein Anrufbeantworter geschaltet.
              Wir rufen Sie gerne zurück.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Methods Section -->
    <section class="contact-methods section">
      <div class="container">
        <h2 class="section-title">Kontaktmöglichkeiten</h2>
        <div class="contact-grid">
          <div class="contact-card">
            <div class="contact-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="contact-card__title">Telefon</h3>
            <p class="contact-card__info">
              <a href="tel:+4998148749960" class="contact-link">
                0981 - 48749960
              </a>
            </p>
            <p class="contact-card__description">
              Rufen Sie uns während der Sprechzeiten an
            </p>
          </div>

          <div class="contact-card">
            <div class="contact-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="contact-card__title">E-Mail</h3>
            <p class="contact-card__info">
              <a href="mailto:kontakt@praxis-ansbach.de" class="contact-link">
                kontakt@praxis-ansbach.de
              </a>
            </p>
            <p class="contact-card__description">
              Schreiben Sie uns für allgemeine Anfragen
            </p>
          </div>

          <div class="contact-card">
            <div class="contact-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="contact-card__title">Persönlich</h3>
            <p class="contact-card__info">
              Kanalstraße 2-12, 4. OG<br>
              91522 Ansbach
            </p>
            <p class="contact-card__description">
              Besuchen Sie uns in unserer Praxis
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process section">
      <div class="container">
        <h2 class="section-title">Ablauf der Terminvereinbarung</h2>
        <div class="process__steps">
          <div class="process__step">
            <div class="process__number">1</div>
            <h3 class="process__title">Erstkontakt</h3>
            <p class="process__description">
              Kontaktieren Sie uns telefonisch oder per E-Mail. Wir besprechen
              Ihr Anliegen und vereinbaren einen Termin für ein Erstgespräch.
            </p>
          </div>

          <div class="process__step">
            <div class="process__number">2</div>
            <h3 class="process__title">Erstgespräch</h3>
            <p class="process__description">
              Im Erstgespräch lernen wir uns kennen und ich erhalte einen
              ersten Eindruck von Ihrer Situation. Gemeinsam klären wir, ob
              eine Therapie sinnvoll ist.
            </p>
          </div>

          <div class="process__step">
            <div class="process__number">3</div>
            <h3 class="process__title">Probatorische Sitzungen</h3>
            <p class="process__description">
              In bis zu 6 probatorischen Sitzungen erfolgt eine ausführliche
              Diagnostik. Wir erstellen gemeinsam einen Behandlungsplan.
            </p>
          </div>

          <div class="process__step">
            <div class="process__number">4</div>
            <h3 class="process__title">Therapiebeginn</h3>
            <p class="process__description">
              Nach Genehmigung durch die Krankenkasse beginnt die eigentliche
              Therapie. Die Häufigkeit und Dauer wird individuell festgelegt.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section">
      <div class="container">
        <div class="cta__card">
          <h2 class="cta__title">Bereit für den ersten Schritt?</h2>
          <p class="cta__text">
            Kontaktieren Sie uns für ein unverbindliches Erstgespräch.
          </p>
          <div class="cta__actions">
            <RouterLink to="/kontakt" class="btn btn--primary">
              Jetzt Kontakt aufnehmen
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
  text-align: center;
}

.hero__title {
  font-size: var(--font-size-4xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.hero__description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

/* Office Hours Section */
.office-hours__content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.office-hours__subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-10);
}

.schedule {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-10);
}

.schedule__item {
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
  padding: var(--spacing-6);
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.schedule__icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(217, 74, 56, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
  flex-shrink: 0;
}

.schedule__icon svg {
  width: 24px;
  height: 24px;
}

.schedule__details {
  text-align: left;
}

.schedule__day {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-1);
}

.schedule__time {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.voicemail {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
  background-color: rgba(33, 150, 243, 0.1);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-info);
}

.voicemail__icon {
  width: 32px;
  height: 32px;
  color: var(--color-info);
  flex-shrink: 0;
}

.voicemail__text {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  text-align: left;
  margin: 0;
}

/* Contact Methods Section */
.contact-methods {
  background-color: var(--color-background-alt);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .contact-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.contact-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  text-align: center;
  box-shadow: var(--shadow-md);
  transition: transform var(--transition-base);
}

.contact-card:hover {
  transform: translateY(-4px);
}

.contact-card__icon {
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

.contact-card__icon svg {
  width: 32px;
  height: 32px;
}

.contact-card__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.contact-card__info {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-3);
}

.contact-link {
  color: var(--color-primary);
  text-decoration: none;
  transition: opacity var(--transition-base);
}

.contact-link:hover {
  opacity: 0.8;
}

.contact-card__description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Process Section */
.process__steps {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .process__steps {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .process__steps {
    grid-template-columns: repeat(4, 1fr);
  }
}

.process__step {
  text-align: center;
}

.process__number {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-white);
  background-color: var(--color-primary);
  border-radius: 50%;
}

.process__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-3);
}

.process__description {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin: 0;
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
  margin-bottom: var(--spacing-8);
}

.cta__actions {
  display: flex;
  justify-content: center;
}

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
}

.btn--primary {
  background-color: var(--color-white);
  color: var(--color-primary);
}

.btn--primary:hover {
  background-color: var(--color-gray-100);
}
</style>
