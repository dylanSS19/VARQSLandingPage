const UNDERLINE_COLORS = {
  mint: 'after:bg-varqs-mint',
  navy: 'after:bg-varqs-navy',
}

export default function SectionHeading({
  children,
  underlineColor = 'mint',
  className = '',
}) {
  return (
    <h2
      className={`relative inline-block self-start text-balance pb-2 font-bold leading-tight text-varqs-navy after:absolute after:bottom-0 after:left-0 after:h-0.75 after:w-full after:origin-center after:scale-x-0 after:rounded-full after:transition-transform after:duration-500 after:ease-out hover:after:scale-x-100 motion-reduce:after:transition-none ${UNDERLINE_COLORS[underlineColor]} ${className}`}
    >
      {children}
    </h2>
  )
}
