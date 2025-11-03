<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const navigationLinks = [
  { name: 'Home', path: '/', label: 'Home' },
  { name: 'Therapeutin', path: '/therapeutin', label: 'Therapeutin' },
  { name: 'Therapien', path: '/therapien', label: 'Therapie' },
  { name: 'Facilities', path: '/raeumlichkeiten', label: 'Räumlichkeiten' },
  { name: 'Appointments', path: '/termine', label: 'Termine' },
  { name: 'Contact', path: '/kontakt', label: 'Kontakt' },
  { name: 'Emergency', path: '/notfall', label: 'Notfall', isEmergency: true },
  { name: 'Directions', path: '/wegweiser', label: 'Wegweiser' }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  // Prevent body scroll when menu is open
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="header"
    :class="{ 'header--scrolled': isScrolled }"
    role="banner"
  >
    <div class="header__container container">
      <!-- Logo -->
      <RouterLink
        to="/"
        class="header__logo"
        @click="closeMobileMenu"
        aria-label="Praxis Sarai Zeller - Zur Startseite"
      >
        <div class="logo">
          <div class="logo__icon">
            <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <!-- Stylized bird icon representing care and growth -->
              <circle cx="25" cy="25" r="20" fill="#D94A38"/>
              <path d="M25 15 L30 25 L25 22 L20 25 Z" fill="#FFED4E"/>
              <circle cx="22" cy="20" r="2" fill="#FFFFFF"/>
              <circle cx="28" cy="20" r="2" fill="#FFFFFF"/>
            </svg>
          </div>
          <div class="logo__text">
            <span class="logo__title">Praxis Sarai Zeller</span>
            <span class="logo__subtitle">Kinder- und Jugendlichenpsychotherapie</span>
          </div>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="header__nav" role="navigation" aria-label="Hauptnavigation">
        <ul class="nav-list">
          <li
            v-for="link in navigationLinks"
            :key="link.name"
            class="nav-list__item"
          >
            <RouterLink
              :to="link.path"
              class="nav-list__link"
              :class="{
                'nav-list__link--active': route.path === link.path,
                'nav-list__link--emergency': link.isEmergency
              }"
              :aria-current="route.path === link.path ? 'page' : undefined"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        class="header__menu-button"
        @click="toggleMobileMenu"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Menü öffnen/schließen"
      >
        <span class="menu-icon" :class="{ 'menu-icon--open': isMobileMenuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="mobile-menu">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-menu"
        id="mobile-menu"
        @click.self="closeMobileMenu"
      >
        <nav class="mobile-menu__nav" role="navigation" aria-label="Mobile Navigation">
          <ul class="mobile-menu__list">
            <li
              v-for="link in navigationLinks"
              :key="link.name"
              class="mobile-menu__item"
            >
              <RouterLink
                :to="link.path"
                class="mobile-menu__link"
                :class="{
                  'mobile-menu__link--active': route.path === link.path,
                  'mobile-menu__link--emergency': link.isEmergency
                }"
                @click="closeMobileMenu"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-white);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: box-shadow var(--transition-base), background-color var(--transition-base);
}

.header--scrolled {
  box-shadow: var(--shadow-md);
}

.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--spacing-4);
  padding-bottom: var(--spacing-4);
  gap: var(--spacing-6);
}

/* Logo Styles */
.header__logo {
  text-decoration: none;
  transition: opacity var(--transition-base);
}

.header__logo:hover {
  opacity: 0.9;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.logo__icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
}

.logo__icon svg {
  width: 100%;
  height: 100%;
}

.logo__text {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.logo__title {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  line-height: 1.2;
}

.logo__subtitle {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  line-height: 1.2;
}

/* Desktop Navigation */
.header__nav {
  display: none;
}

@media (min-width: 1024px) {
  .header__nav {
    display: block;
  }
}

.nav-list {
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-list__item {
  margin: 0;
}

.nav-list__link {
  position: relative;
  display: block;
  padding: var(--spacing-2) var(--spacing-3);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: color var(--transition-base), background-color var(--transition-base);
}

.nav-list__link:hover {
  color: var(--color-primary);
  background-color: rgba(217, 74, 56, 0.05);
}

.nav-list__link--active {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.nav-list__link--active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: var(--spacing-3);
  right: var(--spacing-3);
  height: 2px;
  background-color: var(--color-primary);
  border-radius: 2px;
}

.nav-list__link--emergency {
  color: var(--color-emergency);
  font-weight: var(--font-weight-semibold);
}

.nav-list__link--emergency:hover {
  background-color: rgba(211, 47, 47, 0.05);
}

/* Mobile Menu Button */
.header__menu-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  z-index: var(--z-fixed);
}

@media (min-width: 1024px) {
  .header__menu-button {
    display: none;
  }
}

.menu-icon {
  position: relative;
  width: 24px;
  height: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.menu-icon span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--color-text-primary);
  border-radius: 2px;
  transition: transform var(--transition-base), opacity var(--transition-base);
}

.menu-icon--open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.menu-icon--open span:nth-child(2) {
  opacity: 0;
}

.menu-icon--open span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* Mobile Menu Overlay */
.mobile-menu {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: var(--z-fixed);
  display: flex;
  justify-content: flex-end;
}

.mobile-menu__nav {
  width: 80%;
  max-width: 320px;
  height: 100%;
  background-color: var(--color-white);
  box-shadow: var(--shadow-xl);
  overflow-y: auto;
  padding: var(--spacing-20) var(--spacing-6) var(--spacing-6);
}

.mobile-menu__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.mobile-menu__item {
  margin: 0;
}

.mobile-menu__link {
  display: block;
  padding: var(--spacing-4);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: background-color var(--transition-base), color var(--transition-base);
}

.mobile-menu__link:hover,
.mobile-menu__link:focus {
  background-color: var(--color-gray-100);
  color: var(--color-primary);
}

.mobile-menu__link--active {
  background-color: rgba(217, 74, 56, 0.1);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

.mobile-menu__link--emergency {
  color: var(--color-emergency);
  font-weight: var(--font-weight-bold);
}

.mobile-menu__link--emergency:hover {
  background-color: rgba(211, 47, 47, 0.1);
}

/* Mobile Menu Transitions */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity var(--transition-base);
}

.mobile-menu-enter-active .mobile-menu__nav,
.mobile-menu-leave-active .mobile-menu__nav {
  transition: transform var(--transition-base);
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}

.mobile-menu-enter-from .mobile-menu__nav,
.mobile-menu-leave-to .mobile-menu__nav {
  transform: translateX(100%);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .logo__subtitle {
    display: none;
  }

  .logo__icon {
    width: 40px;
    height: 40px;
  }

  .logo__title {
    font-size: var(--font-size-base);
  }
}
</style>
