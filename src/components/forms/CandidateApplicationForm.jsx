import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'
import { Checkbox, Input, Select, Textarea } from './fields'
import { rules, validateResume } from '../../services/validation'
import FileUpload from './FileUpload'
import { PreviewNotice, SubmissionResult } from './FormStatus'
import { useFormSubmission } from '../../hooks/useFormSubmission'

const experienceOptions = [
  'Fresher',
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  '5–10 years',
  '10–15 years',
  '15+ years',
]

const defaultValues = {
  fullName: '',
  phone: '',
  email: '',
  currentLocation: '',
  experience: '',
  preferredRole: '',
  preferredLocation: '',
  resume: null,
  additionalInfo: '',
  consent: false,
}

export default function CandidateApplicationForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues, mode: 'onTouched' })
  const { result, submit, reset: resetResult } = useFormSubmission('candidate-application')

  if (result)
    return (
      <SubmissionResult
        result={result}
        extra="Your resume stayed on your device and was not uploaded."
        onEdit={resetResult}
        onReset={() => {
          reset(defaultValues)
          resetResult()
        }}
      />
    )

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-6" aria-label="Resume submission">
      <PreviewNotice>
        <strong className="font-semibold text-navy">Preview form.</strong> Online submission is not live yet. Your
        details and resume are not sent or uploaded, and stay on your device.
      </PreviewNotice>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Full Name" required autoComplete="name" error={errors.fullName?.message}
          {...register('fullName', rules.name)} />
        <Input label="Phone Number" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91"
          error={errors.phone?.message} {...register('phone', rules.phone)} />
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message}
          {...register('email', rules.email(false))} />
        <Input label="Current Location" required placeholder="City / state" autoComplete="address-level2"
          error={errors.currentLocation?.message} {...register('currentLocation', rules.required('your current location'))} />
        <Select label="Experience" required options={experienceOptions} error={errors.experience?.message}
          {...register('experience', { required: 'Please select your experience.' })} />
        <Input label="Preferred Role" required placeholder="e.g. Customer Service Executive"
          error={errors.preferredRole?.message} {...register('preferredRole', rules.required('your preferred role'))} />
        <Input label="Preferred Location" required placeholder="City / state, or open to relocate"
          className="sm:col-span-2" error={errors.preferredLocation?.message}
          {...register('preferredLocation', rules.required('your preferred location'))} />
      </div>

      <Controller
        name="resume"
        control={control}
        rules={{ validate: (f) => validateResume(f) }}
        render={({ field, fieldState }) => (
          <FileUpload value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />
        )}
      />

      <Textarea label="Additional Information" rows={4}
        placeholder="Notice period, availability, key skills or anything else you would like to share."
        error={errors.additionalInfo?.message}
        {...register('additionalInfo', { maxLength: { value: 2000, message: 'Please keep this under 2,000 characters.' } })} />

      <Checkbox
        label={
          <>
            I agree that PeopleFirst Talent Partners may use these details for recruitment purposes, as described in the{' '}
            <Link to="/privacy" className="font-medium text-teal-700 underline underline-offset-2">
              privacy policy
            </Link>{' '}
            (draft).
          </>
        }
        error={errors.consent?.message}
        {...register('consent', { required: 'Please confirm your consent to continue.' })}
      />

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Fields marked <span className="text-red-700">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-700 px-7 py-4 font-display text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgb(15_124_116/0.8)] transition-all hover:-translate-y-0.5 hover:bg-navy disabled:opacity-60"
        >
          <Send aria-hidden="true" className="size-4" />
          Submit Your Resume
        </button>
      </div>
    </form>
  )
}
