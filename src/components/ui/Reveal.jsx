import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const VARIANTS = {
  up: {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  scale: {
    hidden: 'opacity-0 translate-y-5 scale-[0.96]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  none: {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
}

export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  variant = 'up',
  delay = 0,
  threshold = 0.12,
}) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  const isVisible = reduceMotion || visible

  useEffect(() => {
    if (reduceMotion || visible) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reduceMotion, visible, threshold])

  const stateClasses = VARIANTS[variant] ?? VARIANTS.up

  return (
    <Tag
      ref={ref}
      style={
        delay > 0 && !reduceMotion
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
      className={`transition-[opacity,transform] duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isVisible ? stateClasses.visible : stateClasses.hidden
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
