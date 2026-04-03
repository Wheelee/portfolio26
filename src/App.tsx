import { useState, useEffect } from 'react'
import { useScrollAnimations } from './hooks/useScrollAnimations'
import { useCursor } from './hooks/useCursor'
import GrainOverlay from './components/GrainOverlay'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Stack from './components/sections/Stack'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Formation from './components/sections/Formation'
import Contact from './components/sections/Contact'
import ProjectModal from './components/ProjectModal'
import { Project } from './data/content'

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { cursorPosition, cursorVariant, setCursorVariant } = useCursor()

  useScrollAnimations()

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = ''
    setTimeout(() => setSelectedProject(null), 500)
  }

  useEffect(() => {
    // Disable default cursor on desktop
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (mediaQuery.matches) {
      document.body.classList.add('custom-cursor-active')
    }

    return () => {
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  return (
    <div className="app">
      <GrainOverlay />
      <CustomCursor 
        position={cursorPosition} 
        variant={cursorVariant} 
      />
      <Navbar onCursorChange={setCursorVariant} />
      
      <main className="main-content">
        <Hero onCursorChange={setCursorVariant} />
        <Marquee />
        <About onCursorChange={setCursorVariant} />
        <Stack onCursorChange={setCursorVariant} />
        <Experience onCursorChange={setCursorVariant} />
        <Projects 
          onProjectClick={handleProjectClick} 
          onCursorChange={setCursorVariant}
        />
        <Formation onCursorChange={setCursorVariant} />
        <Contact onCursorChange={setCursorVariant} />
      </main>

      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onCursorChange={setCursorVariant}
      />
    </div>
  )
}

export default App
