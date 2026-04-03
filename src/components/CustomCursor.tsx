import { memo, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { CursorVariant } from '../hooks/useCursor'

interface CustomCursorProps {
  position: { x: number; y: number }
  variant: CursorVariant
}

const CustomCursor = memo(function CustomCursor({ position, variant }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (dotRef.current) {
      gsap.to(dotRef.current, {
        x: position.x,
        y: position.y,
        duration: 0.15,
        ease: 'power2.out'
      })
    }

    if (ringRef.current) {
      gsap.to(ringRef.current, {
        x: position.x,
        y: position.y,
        duration: 0.4,
        ease: 'power2.out'
      })
    }
  }, [position])

  const getVariantClass = () => {
    switch (variant) {
      case 'expanded':
        return 'expanded'
      case 'project':
        return 'project'
      default:
        return ''
    }
  }

  return (
    <div className="cursor-wrapper" aria-hidden="true">
      <div 
        ref={dotRef}
        className={`cursor-dot ${getVariantClass()}`}
        style={{
          left: 0,
          top: 0,
          transform: 'translate(-50%, -50%)'
        }}
      />
      <div 
        ref={ringRef}
        className={`cursor-ring ${variant !== 'default' ? 'hidden' : ''}`}
        style={{
          left: 0,
          top: 0,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </div>
  )
})

export default CustomCursor
