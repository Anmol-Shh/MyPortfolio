import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema } from '../../lib/validation'
import { sendContactEmail, EmailDeliveryError } from '../../lib/emailjs'
import { portfolioData } from '../../data/portfolio'
import type { ContactFormState, ContactFormStatus } from '../../types'

/**
 * Controlled contact form using React Hook Form + Zod.
 * Displays inline validation errors and accessible EmailJS delivery feedback.
 */
export function ContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>({ type: 'idle' })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormState>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  })

  const onSubmit = async (data: ContactFormState) => {
    setStatus({ type: 'submitting' })
    try {
      await sendContactEmail(data)
      setStatus({ type: 'success', message: "Message sent! I'll get back to you soon." })
      reset()
    } catch (err) {
      const isTimeout = err instanceof EmailDeliveryError && err.name === 'EmailTimeoutError'
      setStatus({
        type: 'error',
        message: isTimeout
          ? 'Request timed out. Please try emailing directly.'
          : 'Something went wrong. Please try emailing directly.',
      })
    }
  }

  const inputBase =
    'w-full rounded-md border bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#111110] placeholder-[#87857E] outline-none transition-colors duration-150 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 dark:bg-[#0C0C0B] dark:text-[#F5F4F0] dark:placeholder-[#73716A] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/20'
  const inputNormal = 'border-[#E6E4DD] dark:border-[#262623]'
  const inputError = 'border-red-500 dark:border-red-400'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="space-y-5"
    >
      {/* Name field */}
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#111110] dark:text-[#F5F4F0]">
          Name <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          placeholder="Your name"
          className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
          {...register('name')}
        />
        {errors.name && (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email field */}
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[#111110] dark:text-[#F5F4F0]">
          Email <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          placeholder="you@company.com"
          className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
          {...register('email')}
        />
        {errors.email && (
          <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Message field */}
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#111110] dark:text-[#F5F4F0]">
          Message <span aria-hidden="true" className="text-red-600 dark:text-red-400">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell me about the role, project, or question..."
          className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
          {...register('message')}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting || status.type === 'submitting'}
        aria-busy={isSubmitting || status.type === 'submitting'}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#111110] px-6 py-2.5 text-sm font-medium text-[#FAFAF8] transition-colors duration-150 hover:bg-[#2A2A27] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-[#F5F4F0] dark:text-[#0C0C0B] dark:hover:bg-[#E2E0D8] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#141413]"
      >
        {isSubmitting || status.type === 'submitting' ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending…
          </span>
        ) : (
          'Send Message'
        )}
      </button>

      {/* Status messages */}
      {status.type === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-md border border-emerald-700/25 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          ✓ {status.message}
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="rounded-md border border-red-500/30 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300"
        >
          {status.message}{' '}
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="font-medium underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-500"
          >
            {portfolioData.contact.email}
          </a>
        </div>
      )}
    </form>
  )
}
