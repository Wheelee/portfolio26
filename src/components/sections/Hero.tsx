import { memo } from 'react'
import { personalInfo } from '../../data/content'
import ChromeOrb from '../ChromeOrb'
import { CursorVariant } from '../../hooks/useCursor'

interface HeroProps {
  onCursorChange: (variant: CursorVariant) => void
}

const Hero = memo(function Hero({ onCursorChange }: HeroProps) {
  const currentYear = new Date().getFullYear()

  return (
    <section className="hero" id="hero">
      {/* Floating label */}
      <div className="hero-label">
      </div>

      {/* Chrome orb - positioned absolutely */}
      <div className="hero-orb-container">
        <ChromeOrb />
      </div>

      {/* Main name */}
      <h1 className="hero-name">
        <span className="hero-name-line">
          <span className="hero-name-text">{personalInfo.firstName}</span>
        </span>
        <span className="hero-name-line">
          <span className="hero-name-text">{personalInfo.lastName}</span>
        </span>
      </h1>

      {/* Statement */}
      <p className="hero-statement">
        Concevoir des <strong>systèmes intelligents</strong><br />
        à l'intersection de<br />
        <em>la data, l'IA et le web.</em>
      </p>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
})

export default Hero
