import { useState, useEffect, useCallback } from 'react'

export type CursorVariant = 'default' | 'expanded' | 'project'

interface CursorPosition {
  x: number
  y: number
}

export function useCursor() {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default')
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    // Check if touch device
    const mediaQuery = window.matchMedia('(hover: none) and (pointer: coarse)')
    setIsTouch(mediaQuery.matches)

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsTouch(e.matches)
    }

    mediaQuery.addEventListener('change', handleMediaChange)

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
    }
  }, [])

  useEffect(() => {
    if (isTouch) return

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isTouch])

  const handleCursorChange = useCallback((variant: CursorVariant) => {
    if (!isTouch) {
      setCursorVariant(variant)
    }
  }, [isTouch])

  return {
    cursorPosition,
    cursorVariant,
    setCursorVariant: handleCursorChange,
    isTouch
  }
}

export default useCursor
