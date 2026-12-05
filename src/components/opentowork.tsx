'use client'

import { useEffect, useRef } from 'react'

function backInOut(t: number, overshoot = 1): number {
  const c2 = overshoot * 1.525
  return t < 0.5
    ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
    : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2
}

export default function OpenToWork() {
  const otwTextRef = useRef<SVGTextPathElement>(null)

  useEffect(() => {
    const el = otwTextRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.setAttribute('startOffset', '20%')
      return
    }

    const from = 100
    const to = 20
    const duration = 2500
    let start: number | null = null
    let rafId = 0

    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / duration, 1)
      const value = from + (to - from) * backInOut(progress, 1)
      el.setAttribute('startOffset', `${value}%`)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    el.setAttribute('startOffset', `${from}%`)
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <a
      href='mailto:jonathan.minori@gmail.com'
      className='badge-pop absolute right-0 aspect-square w-24 overflow-hidden rounded-full bg-[#3E1EFF] dark:bg-neutral-200'
    >
      <svg
        width='132'
        height='66'
        viewBox='0 0 132 66'
        className='-translate-x-[51px] translate-y-[15px] overflow-visible'
        fill='currentColor'
      >
        <path
          id='otw-path'
          d='M90.4549 64.3925C82.4845 62.2568 75.6249 57.1694 71.2675 50.1621C66.9101 43.1548 65.3812 34.7525 66.991 26.6595C68.6008 18.5665 73.2288 11.3888 79.936 6.58243C86.6433 1.77608 94.9277 -0.299032 103.109 0.778027C111.29 1.85509 118.755 6.00367 123.989 12.3822C129.224 18.7608 131.837 26.8917 131.297 35.1256C130.757 43.3595 127.106 51.0798 121.083 56.7205C115.061 62.3612 107.118 65.4999 98.8664 65.4999H0.5'
          stroke='transparent'
          fill='transparent'
        />
        <text>
          <textPath
            ref={otwTextRef}
            className='select-none text-xs font-semibold uppercase tracking-tighter text-[#DDEBF2] dark:text-neutral-950'
            href='#otw-path'
            startOffset='20%'
          >
            Open to Work
          </textPath>
        </text>
      </svg>
    </a>
  )
}
