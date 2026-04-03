import { memo } from 'react'
import { projects, Project } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface ProjectsProps {
  onProjectClick: (project: Project) => void
  onCursorChange: (variant: CursorVariant) => void
}

const Projects = memo(function Projects({ onProjectClick, onCursorChange }: ProjectsProps) {
  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <header className="projects-header">
          <h2 className="projects-title-left">PROJETS</h2>
          <h2 className="projects-title-right">Clés</h2>
        </header>

        <div className="projects-list">
          {projects.map((project) => (
            <article 
              key={project.id}
              className="project-card glass-card"
              onClick={() => onProjectClick(project)}
              onMouseEnter={() => onCursorChange('project')}
              onMouseLeave={() => onCursorChange('default')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onProjectClick(project)
                }
              }}
              aria-label={`View project: ${project.title}`}
            >
              <div className="project-card-inner">
                <span className="project-number" aria-hidden="true">
                  {project.number}
                </span>
                
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="project-description">
                    {project.shortDescription}
                  </p>
                </div>

                <span className="project-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
})

export default Projects
