import BackgroundVideo from '@/components/backgroundvideo'
import MinoHeading from '@/components/mino-heading'

export default function Home() {
  return (
    <div id='wrapper' className='container z-10'>
      <div id='content' className='prose pb-24 pt-24 text-xl font-normal'>
        <article id='intro' className='mb-14'>
          <MinoHeading subtitle='Design director based in Portland, Oregon' />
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
