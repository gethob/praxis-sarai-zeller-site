<script setup>
// import ContactForm from '@/components/Forms/ContactForm.vue'
</script>

<template>
  <div class="contact">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <h1 class="hero__title">Kontakt</h1>
        <p class="hero__description">
          Nehmen Sie Kontakt mit uns auf – wir sind für Sie da
        </p>
      </div>
    </section>

    <!-- Contact Information Section -->
    <section class="contact-info section">
      <div class="container">
        <div class="contact-info__grid">
          <!-- Contact Details -->
          <div class="contact-details">
            <h2 class="contact-details__title">Praxis Sarai Zeller</h2>
            <p class="contact-details__subtitle">
              Kinder- und Jugendlichenpsychotherapie
            </p>

            <div class="contact-item">
              <div class="contact-item__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                </svg>
              </div>
              <div class="contact-item__content">
                <div class="contact-item__label">Adresse</div>
                <div class="contact-item__value">
                  Kanalstraße 2-12, 4. OG<br>
                  91522 Ansbach
                </div>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-item__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="currentColor"/>
                </svg>
              </div>
              <div class="contact-item__content">
                <div class="contact-item__label">Telefon</div>
                <div class="contact-item__value">
                  <a href="tel:+4998148749960" class="contact-link">
                    0981 - 48749960
                  </a>
                </div>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-item__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
                </svg>
              </div>
              <div class="contact-item__content">
                <div class="contact-item__label">Fax</div>
                <div class="contact-item__value">
                  0981 - 48749961
                </div>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-item__icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
                </svg>
              </div>
              <div class="contact-item__content">
                <div class="contact-item__label">E-Mail</div>
                <div class="contact-item__value">
                  <a href="mailto:kontakt@praxis-ansbach.de" class="contact-link">
                    kontakt@praxis-ansbach.de
                  </a>
                </div>
              </div>
            </div>

            <div class="office-hours">
              <h3 class="office-hours__title">Sekretariatszeiten</h3>
              <div class="office-hours__schedule">
                <div class="office-hours__item">
                  <strong>Montag:</strong> 10:00 - 12:00 Uhr
                </div>
                <div class="office-hours__item">
                  <strong>Mittwoch:</strong> 14:00 - 16:00 Uhr
                </div>
              </div>
              <p class="office-hours__note">
                Außerhalb dieser Zeiten ist ein Anrufbeantworter geschaltet.
                Wir rufen Sie gerne zurück.
              </p>
            </div>
          </div>

          <!-- Contact Form -->
          <!-- <div class="contact-form-wrapper">
            <h2 class="contact-form__title">Schreiben Sie uns</h2>
            <p class="contact-form__description">
              Nutzen Sie unser Kontaktformular für allgemeine Anfragen.
              Wir melden uns schnellstmöglich bei Ihnen.
            </p>
            <ContactForm />
          </div> -->
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="map section">
      <div class="container">
        <h2 class="section-title">So finden Sie uns</h2>
        <div class="map__wrapper">
          <!-- Placeholder for map integration -->
          <div class="map__placeholder">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
            </svg>
            <p>Kanalstraße 2-12, 4. OG, 91522 Ansbach</p>
            <RouterLink to="/wegweiser" class="map__link">
              Detaillierte Wegbeschreibung ansehen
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

/* Contact Info Grid */
.contact-info__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
}

@media (min-width: 1024px) {
  .contact-info__grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* Contact Details */
.contact-details__title {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-2);
}

.contact-details__subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-8);
}

.contact-item {
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.contact-item__icon {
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

.contact-item__icon svg {
  width: 24px;
  height: 24px;
}

.contact-item__label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-1);
}

.contact-item__value {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
}

.contact-link {
  color: var(--color-primary);
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

.office-hours {
  margin-top: var(--spacing-8);
  padding: var(--spacing-6);
  background-color: var(--color-background-alt);
  border-radius: var(--radius-lg);
}

.office-hours__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.office-hours__schedule {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}

.office-hours__item {
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.office-hours__note {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Contact Form */
.contact-form-wrapper {
  background-color: var(--color-white);
  padding: var(--spacing-8);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.contact-form__title {
  font-size: var(--font-size-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-3);
}

.contact-form__description {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

/* Map Section */
.map {
  background-color: var(--color-background-alt);
}

.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-8);
}

.map__wrapper {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.map__placeholder {
  aspect-ratio: 16/9;
  background-color: var(--color-gray-200);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-8);
  text-align: center;
}

.map__placeholder svg {
  width: 64px;
  height: 64px;
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.map__placeholder p {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.map__link {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
}

.map__link:hover {
  text-decoration: underline;
}
</style>
