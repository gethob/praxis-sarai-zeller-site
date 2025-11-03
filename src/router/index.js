import { createRouter, createWebHistory } from 'vue-router'

// Lazy-loaded route components for optimal performance
const Home = () => import('@/views/Home.vue')
const Therapeutin = () => import('@/views/Therapeutin.vue')
const Therapien = () => import('@/views/Therapien.vue')
const Facilities = () => import('@/views/Facilities.vue')
const Appointments = () => import('@/views/Appointments.vue')
const Contact = () => import('@/views/Contact.vue')
const Emergency = () => import('@/views/Emergency.vue')
const Directions = () => import('@/views/Directions.vue')
const Legal = () => import('@/views/Legal.vue')
const Privacy = () => import('@/views/Privacy.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Praxis Sarai Zeller | Kinder- und Jugendlichenpsychotherapie',
      description: 'Verhaltenstherapie für Kinder, Jugendliche, junge Erwachsene und Familien in Ansbach'
    }
  },
  {
    path: '/therapeutin',
    name: 'Therapeutin',
    component: Therapeutin,
    alias: ['/about'],
    meta: {
      title: 'Über die Therapeutin | Praxis Sarai Zeller',
      description: 'Diplom-Pädagogin (Univ.) Kinder- und Jugendlichenpsychotherapeutin mit Schwerpunkt Verhaltenstherapie'
    }
  },
  {
    path: '/therapien',
    name: 'Therapien',
    component: Therapien,
    alias: ['/therapy'],
    meta: {
      title: 'Therapieangebote | Praxis Sarai Zeller',
      description: 'Psychotherapie für Kinder, Jugendliche und junge Erwachsene in Einzel- und Gruppentherapie'
    }
  },
  {
    path: '/raeumlichkeiten',
    name: 'Facilities',
    component: Facilities,
    alias: ['/facilities'],
    meta: {
      title: 'Praxisräume | Praxis Sarai Zeller',
      description: 'Impressionen unserer Praxisräume in Ansbach'
    }
  },
  {
    path: '/termine',
    name: 'Appointments',
    component: Appointments,
    alias: ['/appointments'],
    meta: {
      title: 'Termine | Praxis Sarai Zeller',
      description: 'Terminvereinbarung und Sprechzeiten der Praxis'
    }
  },
  {
    path: '/kontakt',
    name: 'Contact',
    component: Contact,
    alias: ['/contact'],
    meta: {
      title: 'Kontakt | Praxis Sarai Zeller',
      description: 'Kontaktinformationen und Anfahrt zur Praxis in Ansbach'
    }
  },
  {
    path: '/notfall',
    name: 'Emergency',
    component: Emergency,
    alias: ['/emergency'],
    meta: {
      title: 'Notfall | Praxis Sarai Zeller',
      description: 'Wichtige Notfallnummern und Krisenkontakte'
    }
  },
  {
    path: '/wegweiser',
    name: 'Directions',
    component: Directions,
    alias: ['/directions'],
    meta: {
      title: 'Wegweiser | Praxis Sarai Zeller',
      description: 'Anfahrt zur Praxis in der Kanalstraße 2-12, Ansbach'
    }
  },
  {
    path: '/impressum',
    name: 'Legal',
    component: Legal,
    alias: ['/legal'],
    meta: {
      title: 'Impressum | Praxis Sarai Zeller',
      description: 'Rechtliche Angaben und Impressum'
    }
  },
  {
    path: '/datenschutz',
    name: 'Privacy',
    component: Privacy,
    alias: ['/privacy'],
    meta: {
      title: 'Datenschutz | Praxis Sarai Zeller',
      description: 'Datenschutzerklärung und Informationen zum Datenschutz'
    }
  },
  // 404 Not Found
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

// Navigation guards for SEO and analytics
router.beforeEach((to, from, next) => {
  // Update document title
  document.title = to.meta.title || 'Praxis Sarai Zeller'

  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription) {
    metaDescription.setAttribute('content', to.meta.description || '')
  } else {
    const meta = document.createElement('meta')
    meta.name = 'description'
    meta.content = to.meta.description || ''
    document.head.appendChild(meta)
  }

  next()
})

export default router
