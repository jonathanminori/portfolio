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

  return null
}
