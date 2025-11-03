<script setup>
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer" role="contentinfo">
    <div class="footer__container container">
      <!-- Footer Content -->
      <div class="footer__content">
        <!-- About Section -->
        <div class="footer__section">
          <h3 class="footer__title">Praxis Sarai Zeller</h3>
          <p class="footer__text">
            Kinder- und Jugendlichenpsychotherapie<br>
            Verhaltenstherapie für Einzelne und Gruppen<br>
            Supervision
          </p>
        </div>

        <!-- Quick Links -->
        <div class="footer__section">
          <h3 class="footer__title">Navigation</h3>
          <ul class="footer__links">
            <li><RouterLink to="/" class="footer__link">Home</RouterLink></li>
            <li><RouterLink to="/therapeutin" class="footer__link">Therapeutin</RouterLink></li>
            <li><RouterLink to="/therapien" class="footer__link">Therapie</RouterLink></li>
            <li><RouterLink to="/termine" class="footer__link">Termine</RouterLink></li>
            <li><RouterLink to="/kontakt" class="footer__link">Kontakt</RouterLink></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer__section">
          <h3 class="footer__title">Kontakt</h3>
          <address class="footer__address">
            <p>Kanalstraße 2-12, 4. OG</p>
            <p>91522 Ansbach</p>
            <p>
              <a href="tel:+4998148749960" class="footer__link">
                Tel: 0981 - 48749960
              </a>
            </p>
            <p>
              <a href="mailto:kontakt@praxis-ansbach.de" class="footer__link">
                kontakt@praxis-ansbach.de
              </a>
            </p>
          </address>
        </div>

        <!-- Emergency -->
        <div class="footer__section">
          <h3 class="footer__title footer__title--emergency">Notfall</h3>
          <p class="footer__text footer__text--small">
            Bei akuten Krisen wenden Sie sich bitte an:
          </p>
          <ul class="footer__links">
            <li>
              <RouterLink to="/notfall" class="footer__link footer__link--emergency">
                Notfallnummern
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer__bottom">
        <div class="footer__legal">
          <p class="footer__copyright">
            © {{ currentYear }} www.praxis-ansbach.de
          </p>
          <nav class="footer__legal-links" aria-label="Rechtliche Links">
            <RouterLink to="/impressum" class="footer__legal-link">
              Impressum
            </RouterLink>
            <span class="footer__separator">|</span>
            <RouterLink to="/datenschutz" class="footer__legal-link">
              Datenschutz
            </RouterLink>
          </nav>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--color-gray-900);
  color: var(--color-white);
  padding: var(--spacing-12) 0 var(--spacing-6);
  margin-top: auto;
}

.footer__container {
  max-width: var(--container-xl);
  margin: 0 auto;
}

.footer__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-8);
}

@media (min-width: 640px) {
  .footer__content {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer__content {
    grid-template-columns: repeat(4, 1fr);
  }
}

.footer__section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.footer__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-white);
  margin-bottom: 0;
}

.footer__title--emergency {
  color: var(--color-error);
}

.footer__text {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-gray-300);
  margin-bottom: 0;
}

.footer__text--small {
  font-size: var(--font-size-xs);
}

.footer__links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.footer__links li {
  margin: 0;
}

.footer__link {
  font-size: var(--font-size-sm);
  color: var(--color-gray-300);
  text-decoration: none;
  transition: color var(--transition-base);
  display: inline-block;
}

.footer__link:hover,
.footer__link:focus {
  color: var(--color-white);
}

.footer__link--emergency {
  color: var(--color-error);
  font-weight: var(--font-weight-semibold);
}

.footer__link--emergency:hover {
  color: var(--color-error);
  opacity: 0.8;
}

.footer__address {
  font-style: normal;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-gray-300);
}

.footer__address p {
  margin-bottom: var(--spacing-2);
}

.footer__bottom {
  border-top: 1px solid var(--color-gray-700);
  padding-top: var(--spacing-6);
}

.footer__legal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  text-align: center;
}

@media (min-width: 768px) {
  .footer__legal {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}

.footer__copyright {
  font-size: var(--font-size-sm);
  color: var(--color-gray-400);
  margin: 0;
}

.footer__legal-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.footer__legal-link {
  font-size: var(--font-size-sm);
  color: var(--color-gray-400);
  text-decoration: none;
  transition: color var(--transition-base);
}

.footer__legal-link:hover,
.footer__legal-link:focus {
  color: var(--color-white);
}

.footer__separator {
  color: var(--color-gray-600);
}

/* Accessibility */
.footer__link:focus-visible,
.footer__legal-link:focus-visible {
  outline: 2px solid var(--color-white);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
</style>
