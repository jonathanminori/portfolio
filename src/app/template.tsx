'use client'

import { useEffect, useState } from 'react'

export default function Template({ children }: { children: React.ReactNode }) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const fallback = window.setTimeout(() => setRevealed(true), 900)
    return () => window.clearTimeout(fallback)
  }, [])

  return (
    <>
      {!revealed && (
        <div
          id='transition-element'
          aria-hidden='true'
          onAnimationEnd={() => setRevealed(true)}
          className='page-transition pointer-events-none fixed inset-0 z-20 bg-neutral-100 dark:bg-neutral-900'
        />
      )}
      {children}
    </>
  )
}
