import { memo } from 'react'
import { experiences } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface ExperienceProps {
  onCursorChange: (variant: CursorVariant) => void
}

const Experience = memo(function Experience({ onCursorChange }: ExperienceProps) {
  return (
    <section className="experience-section section" id="experience">
      <div className="container">
        <header className="experience-header">
          <h2 className="experience-title">EXPERIENCE</h2>
          <span className="experience-subtitle">PRO</span>
        </header>

        <div className="experience-timeline">
          {experiences.map((exp) => (
            <article 
              key={exp.id} 
              className="experience-item"
            >
              <div 
                className="experience-card glass-card"
                onMouseEnter={() => onCursorChange('expanded')}
                onMouseLeave={() => onCursorChange('default')}
              >
                <h3 className="experience-company">{exp.company}</h3>
                <div className="experience-meta">
                  <span className="experience-role">{exp.role}</span>
                  <span className="experience-period">{exp.period}</span>
                  <span className="experience-location">{exp.location}</span>
                </div>
                <ul className="experience-description">
                  {exp.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Experience
