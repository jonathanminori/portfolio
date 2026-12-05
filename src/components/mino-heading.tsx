'use client'

import { useEffect, useRef } from 'react'

interface MinoHeadingProps {
  subtitle: string
  headingClassName?: string
}

export default function MinoHeading({
  subtitle,
  headingClassName = 'mb-0.5'
}: MinoHeadingProps) {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const preMinoRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const updateWidth = () => {
      if (h1Ref.current && preMinoRef.current) {
        h1Ref.current.style.setProperty(
          '--pre-mino-width',
          `${preMinoRef.current.offsetWidth}px`
        )
      }
    }

    updateWidth()
    document.fonts?.ready.then(updateWidth)
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  return (
    <div className='mino-trigger'>
      <h1
        ref={h1Ref}
        className={`mino-heading ${headingClassName} h-5 overflow-hidden text-base font-medium leading-tight text-neutral-950 dark:text-neutral-200`}
      >
        <span ref={preMinoRef} className='mino-pre inline-block'>
          Jonathan&nbsp;
        </span>
        <span className='inline-block'>Mino</span>
        <span className='mino-post inline-block'>ri</span>
      </h1>
      <h2 className='mt-0 text-sm font-normal text-neutral-950 opacity-60 dark:text-neutral-200'>
        {subtitle}
      </h2>
    </div>
  )
}
