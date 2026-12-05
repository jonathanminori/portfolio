'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import BackgroundVideo from '@/components/backgroundvideo'

gsap.registerPlugin(useGSAP)

export default function Home() {
  const h2Ref = useRef<HTMLHeadingElement>(null)
  const preMinoRef = useRef<HTMLSpanElement>(null)
  const minoRef = useRef<HTMLSpanElement>(null)
  const postMinoRef = useRef<HTMLSpanElement>(null)
  const tl = useRef<GSAPTimeline | null>(null)

  useEffect(() => {
    if (
      h2Ref.current &&
      preMinoRef.current &&
      minoRef.current &&
      postMinoRef.current
    ) {
      const preMinoWidth = preMinoRef.current.offsetWidth

      tl.current?.kill()
      tl.current = gsap.timeline({ paused: true })

      tl.current
        .to(
          preMinoRef.current,
          {
            y: 20,
            duration: 0.5,
            opacity: 0,
            ease: 'power3.inOut'
          },
          0
        )
        .to(
          postMinoRef.current,
          {
            y: -20,
            duration: 0.5,
            opacity: 0,
            ease: 'power3.inOut'
          },
          0
        )
        .to(
          h2Ref.current,
          {
            x: -preMinoWidth,
            duration: 0.8,
            ease: 'back.inOut'
          },
          0
        )
    }

    return () => {
      tl.current?.kill()
    }
  }, [])

  const handleMouseOver = () => {
    tl.current?.play()
  }

  const handleMouseOut = () => {
    tl.current?.reverse()
  }

  return (
    <div id='wrapper' className='container z-10'>
      <div id='content' className='prose pb-24 pt-24 text-xl font-normal'>
        <article id='intro' className='mb-14'>
          <div onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
            <h1
              ref={h2Ref}
              className='mb-0.5 h-5 overflow-hidden text-base font-medium leading-tight text-neutral-950 dark:text-neutral-200'
            >
              <span ref={preMinoRef} className='inline-block'>
                {'Jonathan '.split('').map((char, index) => (
                  <span key={index} className='inline-block'>
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
              <span ref={minoRef} className='inline-block'>
                {'Mino'.split('').map((char, index) => (
                  <span key={index} className='inline-block'>
                    {char}
                  </span>
                ))}
              </span>
              <span ref={postMinoRef} className='inline-block'>
                {'ri'.split('').map((char, index) => (
                  <span key={index} className='inline-block'>
                    {char}
                  </span>
                ))}
              </span>
            </h1>
            <h2 className='mt-0 text-sm font-normal text-neutral-950 opacity-60 dark:text-neutral-200'>
              Design director based in Portland, Oregon
            </h2>
          </div>
        </article>
        <article
          id='bio'
          className='relative mb-0 text-neutral-950 dark:text-neutral-200'
        >
          <h3 className='info-headline sr-only'>Overview</h3>
          <p className='sr-only'>
            I&apos;m a hands-on leader and startup founder with two decades of
            experience driving innovation and creative excellence.
          </p>
          <div className='w-full sm:w-180 sm:-translate-x-14'>
            <BackgroundVideo
              videoSrc='/videos/work-montage.mp4'
              className='my-0 aspect-video rounded-lg object-cover'
            />
            <p className='text-center text-xs text-neutral-500'>
              Please{' '}
              <a
                href='mailto:jonathan.minori@gmail.com'
                title='Email me'
                className='caption-link'
              >
                e-mail me
              </a>{' '}
              or{' '}
              <a
                href='https://x.com/jonminori'
                target='blank'
                title='Slide into my DMs'
                className='caption-link'
              >
                slide into my DMs
              </a>{' '}
              for access to case studies.
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}
