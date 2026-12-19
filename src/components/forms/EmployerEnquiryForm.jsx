import { useForm } from 'react-hook-form'
import { Send } from 'lucide-react'
import { Input, Select, Textarea } from './fields'
import { rules } from '../../services/validation'
import { Honeypot, SubmissionResult } from './FormStatus'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { industries } from '../../data/industries'

const defaultValues = {
  companyName: '',
  contactPerson: '',
  designation: '',
  phone: '',
  email: '',
  industry: '',
  jobRole: '',
  vacancies: '',
  location: '',
  requirements: '',
}

export default function EmployerEnquiryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues, mode: 'onTouched' })
  const { result, submit, reset: resetResult } = useFormSubmission('employer-enquiry')

  if (result)
    return (
      <SubmissionResult
        result={result}
        sentText="Your hiring requirement has reached our team. We will get in touch to discuss it."
        onEdit={resetResult}
        onReset={() => {
          reset(defaultValues)
          resetResult()
        }}
      />
    )

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-6" aria-label="Hiring enquiry">
      <Honeypot register={register} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Company Name" required autoComplete="organization" error={errors.companyName?.message}
          {...register('companyName', rules.name)} />
        <Input label="Contact Person" required autoComplete="name" error={errors.contactPerson?.message}
          {...register('contactPerson', rules.name)} />
        <Input label="Designation" required autoComplete="organization-title" error={errors.designation?.message}
          {...register('designation', rules.required('your designation'))} />
        <Input label="Phone Number" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91"
          error={errors.phone?.message} {...register('phone', rules.phone)} />
        <Input label="Work Email" required type="email" autoComplete="email" error={errors.email?.message}
          className="sm:col-span-2" {...register('email', rules.email(true))} />
      </div>

      <div className="border-t border-line pt-6">
        <p className="font-display text-xs font-semibold tracking-[0.16em] text-gold-700 uppercase">Hiring Requirement</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Select label="Industry" required options={[...industries.map((i) => i.name), 'Other']}
            error={errors.industry?.message} {...register('industry', { required: 'Please select an industry.' })} />
          <Input label="Job Role" required placeholder="e.g. Sales Manager" error={errors.jobRole?.message}
            {...register('jobRole', rules.required('the job role'))} />
          <Input label="Number of Vacancies" required type="number" inputMode="numeric" min="1"
            error={errors.vacancies?.message}
            {...register('vacancies', {
              required: 'Please enter the number of vacancies.',
              min: { value: 1, message: 'Please enter at least 1.' },
              max: { value: 10000, message: 'Please enter a realistic number.' },
              pattern: { value: /^\d+$/, message: 'Please enter a whole number.' },
            })} />
          <Input label="Hiring Location" required placeholder="City / state" autoComplete="address-level2"
            error={errors.location?.message} {...register('location', rules.required('the hiring location'))} />
          <Textarea label="Additional Requirements" className="sm:col-span-2" rows={5}
            placeholder="Experience, skills, compensation range, timelines or anything else we should know."
            error={errors.requirements?.message}
            {...register('requirements', { maxLength: { value: 2000, message: 'Please keep this under 2,000 characters.' } })} />
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Fields marked <span className="text-red-700">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-7 py-4 font-display text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgb(20_43_73/0.7)] transition-all hover:-translate-y-0.5 hover:bg-navy-deep disabled:opacity-60"
        >
          <Send aria-hidden="true" className="size-4" />
          Share Hiring Requirement
        </button>
      </div>
    </form>
  )
}
