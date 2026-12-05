'use client'

import { useEffect, useSyncExternalStore } from 'react'

function subscribeTheme(callback: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  window.addEventListener('storage', callback)
  window.addEventListener('theme-change', callback)
  media.addEventListener('change', callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener('theme-change', callback)
    media.removeEventListener('change', callback)
  }
}

function getThemeSnapshot() {
  const storedTheme = localStorage.getItem('theme')
  const prefersDarkScheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches
  return storedTheme === 'dark' || (!storedTheme && prefersDarkScheme)
}

function getServerSnapshot() {
  return false
}

export default function Header() {
  const darkMode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newDarkMode)
    window.dispatchEvent(new Event('theme-change'))
  }

  return (
    <header className='fixed right-0 top-0 z-30 px-8 py-4'>
      <nav>
        <ul className='mt-2 flex space-x-8'>
          <li>
            <button onClick={toggleDarkMode} className='group'>
              <div className='relative m-2 aspect-square w-[10px] cursor-pointer overflow-hidden rounded-full opacity-70 outline outline-[1.5px] outline-offset-1 outline-neutral-800 transition-all duration-200 group-hover:opacity-100 dark:outline-neutral-200'>
                {darkMode && (
                  <div className='absolute left-1/2 top-0 h-full w-1/2 bg-neutral-200 transition-all duration-200 group-hover:left-0 group-hover:w-full'>
                    <p className='sr-only'>Switch to light mode</p>
                  </div>
                )}
                {!darkMode && (
                  <div className='absolute left-0 top-0 h-full w-1/2 bg-neutral-800 transition-all duration-200 group-hover:w-full'>
                    <p className='sr-only'>Switch to dark mode</p>
                  </div>
                )}
              </div>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
