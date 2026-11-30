/** Form validation helpers shared by the frontend forms. */
import { RESUME_RULES } from './forms'

export function formatBytes(b) {
  if (b < 1024) return `${b} B`
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`
  return `${(b / (1024 * 1024)).toFixed(1)} MB`
}

/** Returns an error message, or true when the file passes the resume rules. */
export function validateResume(file, { required = true } = {}) {
  if (!file) return required ? 'Please choose your resume file.' : true
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (!RESUME_RULES.extensions.includes(ext)) return 'Please choose a PDF, DOC or DOCX file.'
  if (file.size > RESUME_RULES.maxBytes) return `This file is ${formatBytes(file.size)}. The limit is 5 MB.`
  if (file.size === 0) return 'This file appears to be empty.'
  return true
}

/** Shared validation rules for react-hook-form. */
export const rules = {
  required: (label) => ({ required: `Please enter ${label}.` }),
  name: {
    required: 'Please enter a name.',
    minLength: { value: 2, message: 'Please enter at least 2 characters.' },
    maxLength: { value: 80, message: 'Please keep this under 80 characters.' },
  },
  phone: {
    required: 'Please enter a phone number.',
    validate: (v) => {
      const digits = v.replace(/\D/g, '')
      if (!/^[+\d][\d\s()-]*$/.test(v.trim())) return 'Use digits, spaces, + or - only.'
      if (digits.length < 10 || digits.length > 13) return 'Please enter a valid phone number (10–13 digits).'
      return true
    },
  },
  email: (required = true) => ({
    ...(required ? { required: 'Please enter an email address.' } : {}),
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Please enter a valid email address.' },
  }),
}
