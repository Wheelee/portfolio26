import { memo } from 'react'
import { marqueeContent } from '../data/content'

const Marquee = memo(function Marquee() {
  // Repeat content 3 times for seamless loop
  const repeatedContent = [...marqueeContent, ...marqueeContent, ...marqueeContent]

  return (
    <section className="marquee-section" aria-label="Skills marquee">
      <div className="marquee-track">
        <div className="marquee-inner">
          <div className="marquee-content">
            {repeatedContent.map((item, index) => (
              <span key={`${item}-${index}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})

export default Marquee
