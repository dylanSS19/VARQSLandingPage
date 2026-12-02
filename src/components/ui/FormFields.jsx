import { ChevronDownIcon } from './Icons'

export const fieldClasses =
  'w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-varqs-navy outline-none transition-colors placeholder:text-varqs-navy/60 focus:border-varqs-mint focus:ring-2 focus:ring-varqs-mint/40'

const selectClasses = `${fieldClasses} appearance-none pr-10 invalid:text-varqs-navy/60 [&>option]:text-varqs-navy`

export function Field({ id, label, hint, error, className = '', children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold text-varqs-navy"
      >
        {label} *
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-varqs-navy/75">
          {hint}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs font-semibold text-varqs-red">
          {error}
        </p>
      )}
    </div>
  )
}

export function SelectField({
  id,
  name,
  label,
  hint,
  error,
  placeholder,
  options,
  className,
}) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      className={className}
    >
      <div className="relative">
        <select
          id={id}
          name={name}
          required
          defaultValue=""
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={selectClasses}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-varqs-navy" />
      </div>
    </Field>
  )
}
