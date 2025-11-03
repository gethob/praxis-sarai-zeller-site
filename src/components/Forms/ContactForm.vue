<script setup>
import { ref, reactive } from 'vue'

const formData = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null) // 'success' | 'error' | null
const honeypot = ref('') // Spam prevention

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const handleSubmit = async () => {
  // Check honeypot (should be empty)
  if (honeypot.value) {
    return
  }

  // Validate
  if (!formData.name || !formData.email || !formData.message) {
    submitStatus.value = 'error'
    return
  }

  if (!validateEmail(formData.email)) {
    submitStatus.value = 'error'
    return
  }

  isSubmitting.value = true
  submitStatus.value = null

  try {
    // In a real implementation, this would send to a backend
    // For now, we'll simulate a successful submission
    await new Promise(resolve => setTimeout(resolve, 1000))

    submitStatus.value = 'success'
    // Reset form
    Object.keys(formData).forEach(key => {
      formData[key] = ''
    })
  } catch (error) {
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="contact-form" @submit.prevent="handleSubmit">
    <!-- Honeypot field (hidden) -->
    <input
      type="text"
      v-model="honeypot"
      class="sr-only"
      tabindex="-1"
      autocomplete="off"
    />

    <div class="form-group">
      <label for="name" class="form-label">Name *</label>
      <input
        id="name"
        v-model="formData.name"
        type="text"
        class="form-input"
        required
        placeholder="Ihr Name"
      />
    </div>

    <div class="form-group">
      <label for="email" class="form-label">E-Mail *</label>
      <input
        id="email"
        v-model="formData.email"
        type="email"
        class="form-input"
        required
        placeholder="ihre.email@beispiel.de"
      />
    </div>

    <div class="form-group">
      <label for="subject" class="form-label">Betreff</label>
      <input
        id="subject"
        v-model="formData.subject"
        type="text"
        class="form-input"
        placeholder="Betreff Ihrer Nachricht"
      />
    </div>

    <div class="form-group">
      <label for="message" class="form-label">Nachricht *</label>
      <textarea
        id="message"
        v-model="formData.message"
        class="form-textarea"
        required
        rows="6"
        placeholder="Ihre Nachricht an uns..."
      ></textarea>
    </div>

    <div v-if="submitStatus === 'success'" class="form-message form-message--success">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
      </svg>
      <span>Ihre Nachricht wurde erfolgreich gesendet!</span>
    </div>

    <div v-if="submitStatus === 'error'" class="form-message form-message--error">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
      </svg>
      <span>Fehler beim Senden. Bitte überprüfen Sie Ihre Eingaben.</span>
    </div>

    <button
      type="submit"
      class="form-submit"
      :disabled="isSubmitting"
    >
      <span v-if="!isSubmitting">Nachricht senden</span>
      <span v-else>Wird gesendet...</span>
    </button>

    <p class="form-note">
      * Pflichtfelder
    </p>
  </form>
</template>

<style scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.form-label {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.form-input,
.form-textarea {
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  padding: var(--spacing-3) var(--spacing-4);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
  width: 100%;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(217, 74, 56, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-message {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
}

.form-message svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.form-message--success {
  background-color: rgba(76, 175, 80, 0.1);
  color: var(--color-success);
  border: 1px solid var(--color-success);
}

.form-message--error {
  background-color: rgba(244, 67, 54, 0.1);
  color: var(--color-error);
  border: 1px solid var(--color-error);
}

.form-submit {
  padding: var(--spacing-4) var(--spacing-6);
  background-color: var(--color-primary);
  color: var(--color-white);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.form-submit:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.form-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-note {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}
</style>
