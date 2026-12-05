import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Archive — Jonathan Minori',
  description: 'Archived versions, experiments, and outtakes.'
}

const archiveItems = [
  {
    title: 'Portfolio 2024',
    description:
      'Previous home page with Currently, Core Skills, Side Quests, Connect, and Colophon.',
    href: '/archive/2024',
    hardNav: false
  },
  {
    title: 'For Owner',
    description:
      'Interactive Fun / Serious × Useless / Valuable grid canvas experiment.',
    href: '/archive/owner',
    hardNav: true
  },
  {
    title: 'Outtakes',
    description:
      'Previously commented-out sections and components: Recognition, Testimonials, and animated badges.',
    href: '/archive/outtakes',
    hardNav: false
  }
]

export default function ArchivePage() {
  return (
    <div id='wrapper' className='container z-10'>
      <div id='content' className='prose pb-32 pt-24 text-xl font-normal'>
        <article className='mb-14'>
          <Link
            href='/'
            className='mb-8 inline-flex items-center gap-1.5 text-sm font-normal text-neutral-500 no-underline transition-colors duration-200 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-200'
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Home
          </Link>
          <h1 className='mb-1.5 text-base font-medium leading-tight text-neutral-950 dark:text-neutral-200'>
            Archive
          </h1>
          <p className='mt-0 text-sm font-normal text-neutral-950 opacity-60 dark:text-neutral-200'>
            Past versions, experiments, and shelved sections.
          </p>
        </article>

        <article className='text-neutral-950 dark:text-neutral-200'>
          <h2 className='info-headline'>Snapshots</h2>
          <ul className='list-outside list-none p-0'>
            {archiveItems.map(item => {
              const inner = (
                <div className='flex w-full items-baseline justify-between gap-4'>
                  <div>
                    <div className='font-normal text-neutral-950 dark:text-neutral-200'>
                      {item.title}
                    </div>
                    <p className='mb-0 mt-1 text-sm font-normal leading-snug text-neutral-500 dark:text-neutral-400'>
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.25}
                    absoluteStrokeWidth
                    className='shrink-0 text-neutral-400 transition-colors duration-200 group-hover:text-neutral-950 dark:text-neutral-600 dark:group-hover:text-neutral-200'
                  />
                </div>
              )

              return (
                <li key={item.href} className='contact-list py-2'>
                  {item.hardNav ? (
                    <a
                      href={item.href}
                      className='group flex cursor-pointer items-center justify-between px-0 py-2 text-neutral-950 no-underline transition-transform duration-200 ease-in-out hover:translate-x-2 dark:text-neutral-200'
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className='group flex cursor-pointer items-center justify-between px-0 py-2 text-neutral-950 no-underline transition-transform duration-200 ease-in-out hover:translate-x-2 dark:text-neutral-200'
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </article>
      </div>
    </div>
  )
}
