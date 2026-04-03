import { memo } from 'react'
import { education } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface FormationProps {
  onCursorChange: (variant: CursorVariant) => void
}

const Formation = memo(function Formation({ onCursorChange }: FormationProps) {
  return (
    <section className="formation-section section" id="formation">
      <div className="container">
        <h2 className="formation-title">FORMATIONS</h2>

        <div className="formation-grid">
          {education.map((edu) => (
            <article 
              key={edu.id}
              className="formation-card glass-card"
              onMouseEnter={() => onCursorChange('expanded')}
              onMouseLeave={() => onCursorChange('default')}
            >
              <div className="formation-school">{edu.school}</div>
              <h3 className="formation-degree">{edu.degree}</h3>
              <p className="formation-field">{edu.field}</p>
              <div className="formation-period">{edu.period}</div>
              <p className="formation-description">{edu.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Formation
