import { memo } from 'react'
import { aboutContent } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface AboutProps {
  onCursorChange: (variant: CursorVariant) => void
}

const About = memo(function About({ onCursorChange }: AboutProps) {
  return (
    <section className="about-section section" id="about">
      {/* Watermark number */}
      <div className="about-watermark watermark-number" aria-hidden="true">
        01
      </div>

      {/* Section label */}
      <div className="about-label">// A PROPOS</div>

      {/* Content */}
      <div className="about-content">
        <p className="about-bio">
          {aboutContent.bio}
        </p>
        <p className="about-bio-secondary">
          {aboutContent.bioSecondary}
        </p>

        {/* Stats */}
        <div className="about-stats">
          {aboutContent.stats.map((stat, index) => (
            <div 
              key={index} 
              className="about-stat-card glass-card"
              onMouseEnter={() => onCursorChange('expanded')}
              onMouseLeave={() => onCursorChange('default')}
            >
              <div className="about-stat-value">{stat.value}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

export default About
