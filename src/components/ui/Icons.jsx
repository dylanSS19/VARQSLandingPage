function ServiceIconFrame({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="relative size-8"
    >
      {children}
    </svg>
  )
}

export function ArrowIcon({ direction = 'right', className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d={
          direction === 'left'
            ? 'M19 12H5m6-6-6 6 6 6'
            : 'M5 12h14m-6-6 6 6-6 6'
        }
      />
    </svg>
  )
}

export function ChevronIcon({ direction = 'right', className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function ChevronDownIcon({ className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function CloseIcon({ className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function MenuIcon({ open, className = 'size-6.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  )
}

export function SearchIcon() {
  return (
    <ServiceIconFrame>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </ServiceIconFrame>
  )
}

export function PenToolIcon() {
  return (
    <ServiceIconFrame>
      <path d="M15.7 4.3 19.7 8.3a1 1 0 0 1 0 1.4L17 12.4 11.6 7l2.7-2.7a1 1 0 0 1 1.4 0Z" />
      <path d="m11.6 7-6.3 1.6a1 1 0 0 0-.7.7L3 20l10.7-1.6a1 1 0 0 0 .7-.7L16 11.4" />
      <circle cx="9.5" cy="14.5" r="1.5" />
      <path d="m3 21 5.7-5.7" />
    </ServiceIconFrame>
  )
}

export function FileTextIcon() {
  return (
    <ServiceIconFrame>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6M9 9h2" />
    </ServiceIconFrame>
  )
}

export function LayersIcon() {
  return (
    <ServiceIconFrame>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </ServiceIconFrame>
  )
}

export function DollarIcon() {
  return (
    <ServiceIconFrame>
      <path d="M12 2v20" />
      <path d="M17 6.5C16.2 5.2 14.3 4.5 12 4.5c-2.8 0-5 1.2-5 3.2s2 2.8 5 3.3 5 1.3 5 3.3-2.2 3.2-5 3.2c-2.4 0-4.3-.8-5.1-2.2" />
    </ServiceIconFrame>
  )
}

export function CheckCircleIcon() {
  return (
    <ServiceIconFrame>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16 10" />
    </ServiceIconFrame>
  )
}

export function LockIcon({ className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

export function ClockIcon({ className = 'size-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export const SERVICE_ICONS = {
  search: SearchIcon,
  'pen-tool': PenToolIcon,
  'file-text': FileTextIcon,
  layers: LayersIcon,
  dollar: DollarIcon,
  'check-circle': CheckCircleIcon,
}
