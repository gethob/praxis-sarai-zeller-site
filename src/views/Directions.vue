<script setup>
// Directions view
</script>

<template>
  <div class="directions">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <h1 class="hero__title">Wegweiser</h1>
        <p class="hero__description">
          So finden Sie unsere Praxis in Ansbach
        </p>
      </div>
    </section>

    <!-- Address Section -->
    <section class="address section">
      <div class="container">
        <div class="address__card">
          <div class="address__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
            </svg>
          </div>
          <div class="address__content">
            <h2 class="address__title">Praxis Sarai Zeller</h2>
            <p class="address__text">
              Kanalstraße 2-12, 4. OG<br>
              91522 Ansbach
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="map section">
      <div class="container">
        <div class="map__wrapper">
          <!-- Placeholder for Google Maps / Mapbox -->
          <div class="map__placeholder">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z" fill="currentColor"/>
            </svg>
            <p>Interaktive Karte</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Directions Section -->
    <section class="directions-info section">
      <div class="container">
        <h2 class="section-title">Anfahrt</h2>
        <div class="directions-grid">
          <!-- By Car -->
          <div class="direction-card">
            <div class="direction-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="direction-card__title">Mit dem Auto</h3>
            <p class="direction-card__description">
              Die Praxis befindet sich zentral in Ansbach. Parkplätze sind in der Umgebung vorhanden.
            </p>
            <ul class="direction-card__list">
              <li>Von der A6: Ausfahrt Ansbach nehmen</li>
              <li>Richtung Innenstadt fahren</li>
              <li>Kanalstraße 2-12, 4. OG</li>
            </ul>
          </div>

          <!-- By Public Transport -->
          <div class="direction-card">
            <div class="direction-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm2 0V6h5v4h-5zm3.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="direction-card__title">Mit öffentlichen Verkehrsmitteln</h3>
            <p class="direction-card__description">
              Die Praxis ist gut mit Bus und Bahn erreichbar.
            </p>
            <ul class="direction-card__list">
              <li>Hauptbahnhof Ansbach: 10 Minuten Fußweg</li>
              <li>Bushaltestelle in der Nähe</li>
              <li>Zentrale Lage in der Innenstadt</li>
            </ul>
          </div>

          <!-- By Foot -->
          <div class="direction-card">
            <div class="direction-card__icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="direction-card__title">Zu Fuß</h3>
            <p class="direction-card__description">
              Die Praxis liegt zentral und ist gut zu Fuß erreichbar.
            </p>
            <ul class="direction-card__list">
              <li>Vom Bahnhof: ca. 10 Minuten</li>
              <li>Von der Innenstadt: ca. 5 Minuten</li>
              <li>Zugang zum Gebäude über das 4. OG</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Parking Section -->
    <section class="parking section">
      <div class="container">
        <div class="info-card">
          <div class="info-card__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 3H6v18h4v-6h3c3.31 0 6-2.69 6-6s-2.69-6-6-6zm.2 8H10V7h3.2c1.1 0 2 .9 2 2s-.9 2-2 2z" fill="currentColor"/>
            </svg>
          </div>
          <div class="info-card__content">
            <h3 class="info-card__title">Parkmöglichkeiten</h3>
            <p class="info-card__text">
              In der Umgebung der Praxis stehen öffentliche Parkplätze zur Verfügung.
              Bitte beachten Sie die Parkgebühren und Parkzeiten.
            </p>
          </div>
        </div>

        <div class="info-card">
          <div class="info-card__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1zM7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1zM7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="currentColor"/>
            </svg>
          </div>
          <div class="info-card__content">
            <h3 class="info-card__title">Barrierefreiheit</h3>
            <p class="info-card__text">
              Das Gebäude verfügt über einen Aufzug zum 4. Obergeschoss.
              Die Praxisräume sind barrierefrei zugänglich.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact section">
      <div class="container">
        <div class="contact__card">
          <h2 class="contact__title">Fragen zur Anfahrt?</h2>
          <p class="contact__text">
            Kontaktieren Sie uns, wenn Sie Unterstützung bei der Anfahrt benötigen.
          </p>
          <div class="contact__actions">
            <RouterLink to="/kontakt" class="btn btn--primary">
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

/* Address */
.address__card {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
  padding: var(--spacing-8);
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.address__icon {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(217, 74, 56, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
}

.address__icon svg {
  width: 32px;
  height: 32px;
}

.address__title {
  font-size: var(--font-size-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
}

.address__text {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Map */
.map {
  background-color: var(--color-background-alt);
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
  margin: 0;
}

/* Directions */
.section-title {
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--spacing-10);
}

.directions-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .directions-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.direction-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
  text-align: center;
}

.direction-card__icon {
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

.direction-card__icon svg {
  width: 32px;
  height: 32px;
}

.direction-card__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
}

.direction-card__description {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
  text-align: left;
}

.direction-card__list {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.direction-card__list li {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  padding-left: var(--spacing-5);
  position: relative;
  margin: 0;
}

.direction-card__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-primary);
}

/* Parking / Info Cards */
.parking {
  background-color: var(--color-background-alt);
}

.info-card {
  display: flex;
  gap: var(--spacing-6);
  padding: var(--spacing-8);
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  margin-bottom: var(--spacing-6);
}

.info-card:last-child {
  margin-bottom: 0;
}

.info-card__icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(217, 74, 56, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
}

.info-card__icon svg {
  width: 24px;
  height: 24px;
}

.info-card__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-3);
}

.info-card__text {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin: 0;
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
  justify-content: center;
}

.btn {
  display: inline-flex;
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

@media (max-width: 640px) {
  .address__card {
    flex-direction: column;
    text-align: center;
  }

  .info-card {
    flex-direction: column;
  }
}
</style>
