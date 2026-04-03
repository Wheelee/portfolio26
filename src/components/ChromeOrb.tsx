import { memo } from 'react'

interface ChromeOrbProps {
  className?: string
}

const ChromeOrb = memo(function ChromeOrb({ className = '' }: ChromeOrbProps) {
  return (
    <div className={`chrome-orb-wrapper ${className}`}>
      <div className="chrome-orb-glow" aria-hidden="true" />
      <div className="chrome-orb" aria-hidden="true" />
    </div>
  )
})

export default ChromeOrb
