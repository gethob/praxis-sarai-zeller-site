<script setup>
// Legal / Impressum page
</script>

<template>
  <div class="legal">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <h1 class="hero__title">Impressum</h1>
        <p class="hero__description">
          Rechtliche Angaben gemäß § 5 TMG
        </p>
      </div>
    </section>

    <!-- Content Section -->
    <section class="content section">
      <div class="container">
        <div class="content__wrapper">
          <!-- Practice Information -->
          <div class="legal-section">
            <h2 class="legal-section__title">Angaben gemäß § 5 TMG</h2>
            <p class="legal-section__content">
              <strong>Praxis Sarai Zeller</strong><br>
              Kinder- und Jugendlichenpsychotherapie<br>
              Kanalstraße 2-12, 4. OG<br>
              91522 Ansbach
            </p>
          </div>

          <!-- Contact -->
          <div class="legal-section">
            <h2 class="legal-section__title">Kontakt</h2>
            <p class="legal-section__content">
              <strong>Telefon:</strong> 0981 - 48749960<br>
              <strong>Fax:</strong> 0981 - 48749961<br>
              <strong>E-Mail:</strong> <a href="mailto:kontakt@praxis-ansbach.de">kontakt@praxis-ansbach.de</a>
            </p>
          </div>

          <!-- Professional Information -->
          <div class="legal-section">
            <h2 class="legal-section__title">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p class="legal-section__content">
              <strong>Berufsbezeichnung:</strong><br>
              Approbierte Kinder- und Jugendlichenpsychotherapeutin<br>
              (verliehen in der Bundesrepublik Deutschland)
            </p>
            <p class="legal-section__content">
              <strong>Zuständige Kammer:</strong><br>
              Psychotherapeutenkammer Bayern<br>
              Birketweg 30<br>
              80639 München
            </p>
            <p class="legal-section__content">
              <strong>Zuständige kassenärztliche Vereinigung:</strong><br>
              Kassenärztliche Vereinigung Bayerns<br>
              Elsenheimerstraße 39<br>
              80687 München
            </p>
            <p class="legal-section__content">
              <strong>Es gelten folgende berufsrechtliche Regelungen:</strong><br>
              - Gesetz über die Berufe des Psychologischen Psychotherapeuten und des Kinder- und Jugendlichenpsychotherapeuten (PsychThG)<br>
              - Berufsordnung für Psychologische Psychotherapeuten und Kinder- und Jugendlichenpsychotherapeuten
            </p>
          </div>

          <!-- Liability -->
          <div class="legal-section">
            <h2 class="legal-section__title">Haftungsausschluss</h2>

            <h3 class="legal-subsection__title">Haftung für Inhalte</h3>
            <p class="legal-section__content">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>

            <h3 class="legal-subsection__title">Haftung für Links</h3>
            <p class="legal-section__content">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>

            <h3 class="legal-subsection__title">Urheberrecht</h3>
            <p class="legal-section__content">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
              dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
              der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
              Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </div>

          <!-- Website Information -->
          <div class="legal-section">
            <h2 class="legal-section__title">Technische Umsetzung</h2>
            <p class="legal-section__content">
              Website: www.praxis-ansbach.de<br>
              © 2016 - {{ new Date().getFullYear() }} Praxis Sarai Zeller
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="cta section">
      <div class="container">
        <div class="cta__card">
          <h2 class="cta__title">Haben Sie Fragen?</h2>
          <p class="cta__text">
            Bei Fragen zum Impressum oder rechtlichen Anliegen kontaktieren Sie uns gerne.
          </p>
          <div class="cta__actions">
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

/* Content */
.content__wrapper {
  max-width: 900px;
  margin: 0 auto;
}

.legal-section {
  margin-bottom: var(--spacing-12);
}

.legal-section:last-child {
  margin-bottom: 0;
}

.legal-section__title {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-6);
  padding-bottom: var(--spacing-3);
  border-bottom: 2px solid var(--color-gray-200);
}

.legal-subsection__title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-top: var(--spacing-6);
  margin-bottom: var(--spacing-4);
}

.legal-section__content {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.legal-section__content:last-child {
  margin-bottom: 0;
}

.legal-section__content a {
  color: var(--color-primary);
  text-decoration: none;
}

.legal-section__content a:hover {
  text-decoration: underline;
}

.legal-section__content strong {
  color: var(--color-text-primary);
  font-weight: var(--font-weight-semibold);
}

/* CTA */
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
