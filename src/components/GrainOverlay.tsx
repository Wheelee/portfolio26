import { memo } from 'react'

const GrainOverlay = memo(function GrainOverlay() {
  return (
    <svg 
      className="grain-overlay"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0.04
      }}
    >
      <filter id="grain-filter">
        <feTurbulence 
          type="fractalNoise" 
          baseFrequency="0.65" 
          numOctaves="3" 
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect 
        width="100%" 
        height="100%" 
        filter="url(#grain-filter)" 
      />
    </svg>
  )
})

export default GrainOverlay
