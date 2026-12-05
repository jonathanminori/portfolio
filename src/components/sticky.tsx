'use client'

import React, { useEffect, useRef, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

const STIFFNESS = 180
const DAMPING = 10
const REST_THRESHOLD = 0.05

const Sticky: React.FC<Props> = ({ children }) => {
  const magnetic = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = magnetic.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let posX = 0
    let posY = 0
    let velX = 0
    let velY = 0
    let targetX = 0
    let targetY = 0
    let rafId: number | null = null
    let lastTime = 0

    const step = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60
      lastTime = now

      const ax = (targetX - posX) * STIFFNESS - velX * DAMPING
      const ay = (targetY - posY) * STIFFNESS - velY * DAMPING

      velX += ax * dt
      velY += ay * dt
      posX += velX * dt
      posY += velY * dt

      const isSettled =
        Math.abs(targetX - posX) < REST_THRESHOLD &&
        Math.abs(targetY - posY) < REST_THRESHOLD &&
        Math.abs(velX) < REST_THRESHOLD &&
        Math.abs(velY) < REST_THRESHOLD

      if (isSettled) {
        posX = targetX
        posY = targetY
        velX = 0
        velY = 0
        el.style.transform =
          posX === 0 && posY === 0
            ? ''
            : `translate3d(${posX}px, ${posY}px, 0)`
        rafId = null
        lastTime = 0
        return
      }

      el.style.transform = `translate3d(${posX}px, ${posY}px, 0)`
      rafId = requestAnimationFrame(step)
    }

    const start = () => {
      if (rafId === null) {
        lastTime = 0
        rafId = requestAnimationFrame(step)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const { height, width, left, top } = el.getBoundingClientRect()
      targetX = e.clientX - (left + width / 2)
      targetY = e.clientY - (top + height / 2)
      start()
    }

    const handleMouseLeave = () => {
      targetX = 0
      targetY = 0
      start()
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId !== null) cancelAnimationFrame(rafId)
      el.style.transform = ''
    }
  }, [])

  return React.cloneElement(
    children as React.ReactElement<{ ref?: React.Ref<HTMLElement> }>,
    { ref: magnetic }
  )
}

export default Sticky
