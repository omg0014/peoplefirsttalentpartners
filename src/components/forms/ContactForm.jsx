import { useForm } from 'react-hook-form'
import { Send } from 'lucide-react'
import { Input, Select, Textarea } from './fields'
import { rules } from '../../services/validation'
import { Honeypot, SubmissionResult } from './FormStatus'
import { useFormSubmission } from '../../hooks/useFormSubmission'

const topics = ['I am an employer looking to hire', 'I am a candidate', 'Partnership enquiry', 'Other']
const defaultValues = { name: '', email: '', phone: '', topic: '', message: '' }

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues, mode: 'onTouched' })
  const { result, submit, reset: resetResult } = useFormSubmission('contact')

  if (result)
    return (
      <SubmissionResult
        result={result}
        sentText="Your message has reached our team. We will get back to you soon."
        onEdit={resetResult}
        onReset={() => {
          reset(defaultValues)
          resetResult()
        }}
      />
    )

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5" aria-label="Contact">
      <Honeypot register={register} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Your Name" required autoComplete="name" error={errors.name?.message} {...register('name', rules.name)} />
        <Input label="Email" required type="email" autoComplete="email" error={errors.email?.message}
          {...register('email', rules.email(true))} />
        <Input label="Phone Number" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91"
          error={errors.phone?.message}
          {...register('phone', { validate: (v) => !v || rules.phone.validate(v) })} />
        <Select label="I Am Contacting You As" required options={topics} error={errors.topic?.message}
          {...register('topic', { required: 'Please choose an option.' })} />
        <Textarea label="Message" required rows={5} className="sm:col-span-2" error={errors.message?.message}
          {...register('message', {
            required: 'Please enter a message.',
            minLength: { value: 10, message: 'Please add a little more detail.' },
            maxLength: { value: 2000, message: 'Please keep this under 2,000 characters.' },
          })} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-7 py-4 font-display text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-deep disabled:opacity-60 sm:w-auto"
      >
        <Send aria-hidden="true" className="size-4" />
        Send Message
      </button>
    </form>
  )
}
