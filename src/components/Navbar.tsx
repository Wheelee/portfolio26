import { memo, useState, useEffect } from 'react'
import { navigation, personalInfo } from '../data/content'
import { CursorVariant } from '../hooks/useCursor'

interface NavbarProps {
  onCursorChange: (variant: CursorVariant) => void
}

const Navbar = memo(function Navbar({ onCursorChange }: NavbarProps) {
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Europe/Paris'
      })
      setCurrentTime(timeString)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top Left - Name & Year */}
      <div className="nav-top-left">
        <span className="nav-name">{navigation.topLeft.label}</span>
        <span className="nav-year">{navigation.topLeft.subtitle}</span>
      </div>

      {/* Top Right - Location & Status */}
      <div className="nav-top-right">
        <span className="nav-location">{navigation.topRight.location}</span>
        <span className="nav-time">{currentTime} CET</span>
        <div className="nav-status">
          <span className="nav-status-dot" />
          <span className="text-label">{navigation.topRight.status}</span>
        </div>
      </div>

      {/* Bottom Left - Navigation Pills */}
      <nav className="nav-bottom-left" aria-label="Main navigation">
        {navigation.bottomLeft.map((item) => (
          <button
            key={item.label}
            className="nav-pill"
            onClick={() => scrollToSection(item.href)}
            onMouseEnter={() => onCursorChange('expanded')}
            onMouseLeave={() => onCursorChange('default')}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom Right - CTA */}
      <div className="nav-bottom-right">
        <a 
          href={`mailto:${personalInfo.email}`}
          className="nav-cta"
          onMouseEnter={() => onCursorChange('expanded')}
          onMouseLeave={() => onCursorChange('default')}
        >
          <span>{navigation.bottomRight.label}</span>
          <span className="nav-cta-arrow">→</span>
        </a>
      </div>
    </>
  )
})

export default Navbar
