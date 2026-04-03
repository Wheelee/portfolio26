import { memo } from 'react'
import { skillCategories } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface StackProps {
  onCursorChange: (variant: CursorVariant) => void
}

const Stack = memo(function Stack({ onCursorChange }: StackProps) {
  return (
    <section className="stack-section section" id="stack">
      <div className="stack-header container">
        <h2 className="stack-title">Savoir-faire</h2>
        <p className="stack-subtitle">arsenal & expertise</p>
      </div>

      <div className="stack-scroll-container">
        <div className="stack-track">
          {skillCategories.map((category) => (
            <div 
              key={category.id} 
              className="stack-category glass-card-static"
              onMouseEnter={() => onCursorChange('expanded')}
              onMouseLeave={() => onCursorChange('default')}
            >
              <h3 className="stack-category-name">{category.name}</h3>
              <div className="stack-skills">
                {category.skills.map((skill, index) => (
                  <span key={index} className="stack-skill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Stack
