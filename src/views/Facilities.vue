<script setup>
import { ref } from 'vue'

const selectedImage = ref(null)

const images = [
  {
    id: 1,
    src: '/images/warten.jpg',
    alt: 'Wartebereich der Praxis',
    title: 'Wartebereich'
  },
  {
    id: 2,
    src: '/images/sz.jpg',
    alt: 'Sarai Zeller',
    title: 'Therapeutin'
  }
  // Add more images as needed
]

const openLightbox = (image) => {
  selectedImage.value = image
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  selectedImage.value = null
  document.body.style.overflow = ''
}
</script>

<template>
  <div class="facilities">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <h1 class="hero__title">Impressionen Praxis</h1>
        <p class="hero__description">
          Unsere Praxisräume bieten eine angenehme und vertrauensvolle Atmosphäre
          für Ihre therapeutische Behandlung.
        </p>
      </div>
    </section>

    <!-- Description Section -->
    <section class="description section">
      <div class="container">
        <div class="description__content">
          <h2 class="description__title">Unsere Räumlichkeiten</h2>
          <p>
            Die Praxis befindet sich in der Kanalstraße 2-12 im 4. Obergeschoss
            in Ansbach. Die Räumlichkeiten sind modern und freundlich gestaltet,
            um eine angenehme therapeutische Atmosphäre zu schaffen.
          </p>
          <p>
            Der Wartebereich ist gemütlich eingerichtet und bietet Ihnen die
            Möglichkeit, vor Ihrem Termin in Ruhe anzukommen. Die Therapieräume
            sind hell, ruhig und vertraulich.
          </p>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="gallery section">
      <div class="container">
        <div class="gallery__grid">
          <div
            v-for="image in images"
            :key="image.id"
            class="gallery__item"
            @click="openLightbox(image)"
            @keypress.enter="openLightbox(image)"
            tabindex="0"
            role="button"
            :aria-label="`${image.title} - Klicken zum Vergrößern`"
          >
            <div class="gallery__image-wrapper">
              <!-- Placeholder for actual images -->
              <div class="gallery__placeholder">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="currentColor"/>
                </svg>
                <p>{{ image.title }}</p>
              </div>
            </div>
            <p class="gallery__caption">{{ image.title }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <Transition name="lightbox">
      <div
        v-if="selectedImage"
        class="lightbox"
        @click.self="closeLightbox"
        @keydown.esc="closeLightbox"
        tabindex="0"
      >
        <button
          class="lightbox__close"
          @click="closeLightbox"
          aria-label="Schließen"
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
          </svg>
        </button>
        <div class="lightbox__content">
          <div class="lightbox__image-wrapper">
            <!-- Placeholder for actual image -->
            <div class="lightbox__placeholder">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <p class="lightbox__caption">{{ selectedImage.title }}</p>
        </div>
      </div>
    </Transition>

    <!-- Contact CTA -->
    <section class="cta section">
      <div class="container">
        <div class="cta__card">
          <h2 class="cta__title">Möchten Sie unsere Praxis besuchen?</h2>
          <p class="cta__text">
            Vereinbaren Sie einen Termin für ein Erstgespräch.
          </p>
          <div class="cta__actions">
            <RouterLink to="/termine" class="btn btn--primary">
              Termin vereinbaren
            </RouterLink>
            <RouterLink to="/wegweiser" class="btn btn--secondary">
              Anfahrt ansehen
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
  line-height: var(--line-height-relaxed);
  max-width: 700px;
  margin: 0 auto;
}

/* Description Section */
.description__content {
  max-width: 800px;
  margin: 0 auto;
}

.description__title {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-6);
}

.description__content p {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

/* Gallery Section */
.gallery {
  background-color: var(--color-background-alt);
}

.gallery__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 768px) {
  .gallery__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .gallery__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery__item {
  cursor: pointer;
  transition: transform var(--transition-base);
  outline: none;
}

.gallery__item:hover {
  transform: scale(1.02);
}

.gallery__item:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 4px;
  border-radius: var(--radius-lg);
}

.gallery__image-wrapper {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  background-color: var(--color-white);
}

.gallery__placeholder {
  aspect-ratio: 4/3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--color-gray-100);
  color: var(--color-gray-500);
  padding: var(--spacing-8);
}

.gallery__placeholder svg {
  width: 64px;
  height: 64px;
  margin-bottom: var(--spacing-4);
}

.gallery__caption {
  margin-top: var(--spacing-3);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  font-weight: var(--font-weight-medium);
  text-align: center;
}

/* Lightbox */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-6);
}

.lightbox__close {
  position: absolute;
  top: var(--spacing-6);
  right: var(--spacing-6);
  width: 48px;
  height: 48px;
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: var(--color-white);
  cursor: pointer;
  transition: background-color var(--transition-base);
  z-index: var(--z-modal);
}

.lightbox__close:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.lightbox__close svg {
  width: 24px;
  height: 24px;
}

.lightbox__content {
  max-width: 1200px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox__image-wrapper {
  width: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.lightbox__placeholder {
  aspect-ratio: 16/9;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--color-gray-800);
  color: var(--color-gray-400);
}

.lightbox__placeholder svg {
  width: 128px;
  height: 128px;
}

.lightbox__caption {
  margin-top: var(--spacing-6);
  font-size: var(--font-size-xl);
  color: var(--color-white);
  text-align: center;
}

/* Lightbox Transitions */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity var(--transition-base);
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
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
