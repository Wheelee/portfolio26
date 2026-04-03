import { memo, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Project } from '../data/content'
import { CursorVariant } from '../hooks/useCursor'

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
  onCursorChange: (variant: CursorVariant) => void
}

const ProjectModal = memo(function ProjectModal({ 
  project, 
  isOpen, 
  onClose,
  onCursorChange 
}: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const leftContentRef = useRef<HTMLDivElement>(null)
  const rightContentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && project) {
      // Animate content in after panel slides up
      const tl = gsap.timeline({ delay: 0.4 })
      
      tl.to(leftContentRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power3.out'
      })
      .to(rightContentRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power3.out'
      }, '-=0.4')
    } else {
      // Reset positions
      if (leftContentRef.current) {
        gsap.set(leftContentRef.current, { opacity: 0, x: -30 })
      }
      if (rightContentRef.current) {
        gsap.set(rightContentRef.current, { opacity: 0, x: 30 })
      }
    }
  }, [isOpen, project])

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose()
    }
  }

  if (!project) return null

  return (
    <div 
      ref={overlayRef}
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container">
        <button 
          className="modal-close"
          onClick={onClose}
          onMouseEnter={() => onCursorChange('expanded')}
          onMouseLeave={() => onCursorChange('default')}
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="modal-content">
          <div className="modal-grid">
            {/* Left side - Title & metadata */}
            <div ref={leftContentRef} className="modal-left">
              <div className="modal-number" aria-hidden="true">
                {project.number}
              </div>
              <h2 id="modal-title" className="modal-title">
                {project.title}
              </h2>
              <p className="modal-category">{project.category}</p>
              <p className="modal-year">{project.year}</p>
            </div>

            {/* Right side - Description & tech */}
            <div ref={rightContentRef} className="modal-right">
              <p className="modal-description">
                {project.fullDescription}
              </p>

              <div className="modal-tech">
                <h3 className="modal-tech-title">Technologies</h3>
                <div className="modal-tech-list">
                  {project.techStack.map((tech, index) => (
                    <span key={index} className="modal-tech-item">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-links">
                {project.links.live && (
                  <a 
                    href={project.links.live}
                    className="modal-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => onCursorChange('expanded')}
                    onMouseLeave={() => onCursorChange('default')}
                  >
                    Live Demo
                    <span>↗</span>
                  </a>
                )}
                {project.links.github && (
                  <a 
                    href={project.links.github}
                    className="modal-link modal-link-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => onCursorChange('expanded')}
                    onMouseLeave={() => onCursorChange('default')}
                  >
                    GitHub
                    <span>↗</span>
                  </a>
                )}
                {project.links.case && (
                  <a 
                    href={project.links.case}
                    className="modal-link modal-link-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => onCursorChange('expanded')}
                    onMouseLeave={() => onCursorChange('default')}
                  >
                    Case Study
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

export default ProjectModal
