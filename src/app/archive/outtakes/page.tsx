'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { EmblaOptionsType } from 'embla-carousel'
import Testimonials from '@/components/testimonials'
import TestimonialsBadge from '@/components/testimonials-badge'
import OpenToWork from '@/components/opentowork'

const testimonialOptions: EmblaOptionsType = { align: 'start', loop: true }

export default function ArchiveOuttakesPage() {
  return (
    <div id='wrapper' className='container z-10'>
      <div id='content' className='prose pb-40 pt-24 text-xl font-normal'>
        <article className='mb-16'>
          <Link
            href='/archive'
            className='mb-8 inline-flex items-center gap-1.5 text-sm font-normal text-neutral-500 no-underline transition-colors duration-200 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-200'
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Archive
          </Link>
          <h1 className='mb-1.5 text-base font-medium leading-tight text-neutral-950 dark:text-neutral-200'>
            Outtakes
          </h1>
          <p className='mt-0 text-sm font-normal text-neutral-950 opacity-60 dark:text-neutral-200'>
            Commented-out sections and component experiments from the 2024
            build.
          </p>
        </article>

        <article
          id='recognition'
          className='mb-24 text-neutral-950 dark:text-neutral-200'
        >
          <h2 className='info-headline'>Recognition</h2>
          <p>
            My work has won notable industry awards, including Cannes, One Show,
            Webby Awards, SXSW, and FWA.
          </p>
        </article>

        <article
          id='testimonials'
          className='mb-24 text-neutral-950 dark:text-neutral-200'
        >
          <h2 className='info-headline'>Testimonials</h2>
          <Testimonials options={testimonialOptions} inline />
        </article>

        <article
          id='badges'
          className='mb-24 text-neutral-950 dark:text-neutral-200'
        >
          <h2 className='info-headline'>Animated Badges</h2>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='relative flex h-44 items-center justify-center rounded-lg bg-neutral-50 p-6 dark:bg-neutral-900'>
              <span className='absolute left-4 top-3 text-xs text-neutral-400'>
                Open to Work
              </span>
              <div className='relative h-24 w-24'>
                <OpenToWork />
              </div>
            </div>
            <div className='relative flex h-44 items-center justify-center rounded-lg bg-neutral-50 p-6 dark:bg-neutral-900'>
              <span className='absolute left-4 top-3 text-xs text-neutral-400'>
                Recent Work / Testimonials Badge
              </span>
              <div className='relative h-24 w-24'>
                <div className='translate-x-16 -translate-y-24'>
                  <TestimonialsBadge />
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
