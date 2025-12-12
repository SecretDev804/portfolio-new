/* eslint-disable @next/next/no-img-element */
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

const services = [
  {
    title: 'Branding',
    description: 'I create distinctive brand identities through strategy and visual design, helping businesses stand out, connect with audiences, and leave a lasting impression.',
    items: ['Brand Strategy', 'Visual Identity Design', 'Logo & Typography', 'Color Palette Creation', 'Brand Guidelines'],
    mainImage: '/assets/images/section/service-1.jpg',
    bgImage: '/assets/images/section/bg-service-1.jpg',
  },
  {
    title: 'Web Design',
    description: "I design modern websites focused on user experience, scalability, and aesthetics. Each project is crafted to express the brand's identity and deliver lasting value.",
    items: ['UI/UX Design', 'Responsive Layouts', 'Interaction & Animation', 'Accessibility Optimization', 'Design Systems'],
    mainImage: '/assets/images/section/service-2.jpg',
    bgImage: '/assets/images/section/bg-service-2.jpg',
  },
  {
    title: 'No-Code Development',
    description: 'I build powerful websites using no-code platforms, ensuring fast deployment, easy management, and flexibility without compromising performance or security.',
    items: ['Framer Development', 'Webflow Development', 'CMS Setup & Integration', 'SEO & Performance Optimization', 'Post-Launch Support'],
    mainImage: '/assets/images/section/service-3.jpg',
    bgImage: '/assets/images/section/bg-service-3.jpg',
  },
]

export default function ServiceSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [isAnimating, setIsAnimating] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isPinned = useRef(false)
  const accumulatedDelta = useRef(0)
  const boundaryDelta = useRef(0)
  const lastScrollY = useRef(0)

  const SCROLL_THRESHOLD = 80
  const BOUNDARY_THRESHOLD = 120

  const goToService = useCallback((newIndex: number) => {
    if (isAnimating || newIndex < 0 || newIndex >= services.length) return false
    if (newIndex === activeIndex) return false

    setIsAnimating(true)
    setPreviousIndex(activeIndex)
    setDirection(newIndex > activeIndex ? 'next' : 'prev')
    setActiveIndex(newIndex)
    accumulatedDelta.current = 0
    boundaryDelta.current = 0

    setTimeout(() => {
      setIsAnimating(false)
    }, 700)

    return true
  }, [isAnimating, activeIndex])

  const handlePrev = useCallback(() => {
    return goToService(activeIndex - 1)
  }, [activeIndex, goToService])

  const handleNext = useCallback(() => {
    return goToService(activeIndex + 1)
  }, [activeIndex, goToService])

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    if (!section || !container) return

    const checkPinned = () => {
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      
      // Section is pinned when it fills the viewport
      const shouldBePinned = rect.top <= 0 && rect.bottom >= viewportHeight
      isPinned.current = shouldBePinned
      
      // Apply sticky positioning via CSS class
      if (shouldBePinned) {
        container.style.position = 'fixed'
        container.style.top = '0'
        container.style.left = '0'
        container.style.right = '0'
        container.style.bottom = '0'
      } else if (rect.top > 0) {
        container.style.position = 'relative'
        container.style.top = 'auto'
        container.style.left = 'auto'
        container.style.right = 'auto'
        container.style.bottom = 'auto'
      } else {
        container.style.position = 'absolute'
        container.style.top = 'auto'
        container.style.bottom = '0'
        container.style.left = '0'
        container.style.right = '0'
      }
    }

    const handleWheel = (e: WheelEvent) => {
      if (!isPinned.current || isAnimating) return

      const delta = e.deltaY
      const isScrollingDown = delta > 0
      const isScrollingUp = delta < 0

      // At first service and scrolling up
      if (activeIndex === 0 && isScrollingUp) {
        boundaryDelta.current += Math.abs(delta)
        if (boundaryDelta.current < BOUNDARY_THRESHOLD) {
          e.preventDefault()
          return
        }
        // Let scroll pass through
        boundaryDelta.current = 0
        return
      }

      // At last service and scrolling down
      if (activeIndex === services.length - 1 && isScrollingDown) {
        boundaryDelta.current += Math.abs(delta)
        if (boundaryDelta.current < BOUNDARY_THRESHOLD) {
          e.preventDefault()
          return
        }
        // Let scroll pass through
        boundaryDelta.current = 0
        return
      }

      // Middle services - always prevent default scroll
      e.preventDefault()
      boundaryDelta.current = 0

      // Accumulate scroll delta
      accumulatedDelta.current += delta

      if (accumulatedDelta.current >= SCROLL_THRESHOLD) {
        handleNext()
        accumulatedDelta.current = 0
      } else if (accumulatedDelta.current <= -SCROLL_THRESHOLD) {
        handlePrev()
        accumulatedDelta.current = 0
      }
    }

    window.addEventListener('scroll', checkPinned, { passive: true })
    window.addEventListener('wheel', handleWheel, { passive: false })
    checkPinned()

    return () => {
      window.removeEventListener('scroll', checkPinned)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [activeIndex, isAnimating, handleNext, handlePrev])

  const currentService = services[activeIndex]
  const nextService = services[activeIndex + 1]
  const prevService = services[activeIndex - 1]

  return (
    <section ref={sectionRef} className="section-service-custom" id="serviceScroll">
      <div ref={containerRef} className="service-container">
        {/* Background Images */}
        <div className="service-backgrounds">
          {services.map((service, i) => (
            <div 
              key={i} 
              className={`service-bg ${activeIndex === i ? 'active' : ''}`}
              style={{ backgroundImage: `url(${service.bgImage})` }}
            >
              <div className="service-bg-overlay"></div>
            </div>
          ))}
        </div>

        <div className="container position-relative h-100">
          <div className="service-layout">
            <div className="s-header">
              <h2 className="text-display-2 fw-semibold">
                Services
              </h2>
              <div className="service-indicators">
                {services.map((_, i) => (
                  <button
                    key={i}
                    className={`indicator ${activeIndex === i ? 'active' : ''}`}
                    onClick={() => goToService(i)}
                  />
                ))}
              </div>
            </div>

            <div className="service-content">
              <div className="service-grid">
                {/* Left - Main Image */}
                <div className="service-col service-col-image">
                  <div className={`service-image-wrap ${direction}`} key={`img-${activeIndex}`}>
                    <div className="service-main-image">
                      <img
                        src={currentService.mainImage}
                        alt={currentService.title}
                      />
                      {/* Spinning badge */}
                      <div className="service-badge">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66Z"/>
                        </svg>
                      </div>
                      {/* Arrow button */}
                      <button
                        className={`service-arrow-btn ${activeIndex === services.length - 1 ? 'prev' : 'next'}`}
                        onClick={() => activeIndex === services.length - 1 ? handlePrev() : handleNext()}
                      >
                        <i className={`icon icon-arrow-long-${activeIndex === services.length - 1 ? 'left' : 'right'}`}></i>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Center - Info */}
                <div className="service-col service-col-info">
                  <div className="service-info" key={`info-${activeIndex}`}>
                    <h3 className="service-title">{currentService.title}</h3>
                    <p className="service-desc text-white-64">{currentService.description}</p>
                    <div className="br-line"></div>
                    <ul className="service-list tf-list vertical">
                      {currentService.items.map((item, j) => (
                        <li key={j} className="letter-space--1">
                          <span className="text-primary">//</span> {item}
                        </li>
                      ))}
                    </ul>
                    <a href="#contactScroll" className="tf-btn">START A PROJECT</a>
                  </div>
                </div>

                {/* Right - Preview */}
                <div className="service-col service-col-preview">
                  <div className="service-preview-wrap">
                    {nextService && (
                      <div
                        className="service-preview next"
                        onClick={() => handleNext()}
                      >
                        <div className="preview-image">
                          <img src={nextService.mainImage} alt={nextService.title} />
                        </div>
                        <div className="preview-label">
                          <span>Next</span>
                          <p>{nextService.title}</p>
                        </div>
                      </div>
                    )}
                    {!nextService && prevService && (
                      <div
                        className="service-preview prev"
                        onClick={() => handlePrev()}
                      >
                        <div className="preview-image">
                          <img src={prevService.mainImage} alt={prevService.title} />
                        </div>
                        <div className="preview-label">
                          <span>Previous</span>
                          <p>{prevService.title}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll hint */}
            <div className="scroll-hint">
              <span>Scroll to navigate</span>
              <div className="scroll-indicator">
                <span className="dot"></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .section-service-custom {
          position: relative;
          height: 300vh;
        }

        .service-container {
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        .service-backgrounds {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 0;
        }

        .service-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 0.8s ease;
        }

        .service-bg.active {
          opacity: 1;
        }

        .service-bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .service-container .container {
          z-index: 1;
          height: 100%;
        }

        .service-layout {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 80px 0 60px;
        }

        .s-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          flex-shrink: 0;
        }

        .service-indicators {
          display: flex;
          gap: 12px;
        }

        .indicator {
          width: 40px;
          height: 4px;
          background: rgba(255,255,255,0.2);
          border: none;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active {
          background: var(--primary);
          width: 60px;
        }

        .service-content {
          flex: 1;
          display: flex;
          align-items: center;
          min-height: 0;
        }

        .service-grid {
          display: grid;
          grid-template-columns: 38% 32% 30%;
          gap: 40px;
          align-items: center;
          width: 100%;
        }

        .service-col {
          display: flex;
          align-items: center;
        }

        .service-col-image {
          justify-content: flex-start;
        }

        .service-col-info {
          justify-content: center;
        }

        .service-col-preview {
          justify-content: flex-end;
        }

        .service-image-wrap {
          position: relative;
          width: 100%;
        }

        .service-image-wrap.next {
          animation: slideInFromRight 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .service-image-wrap.prev {
          animation: slideInFromLeft 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(80px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-80px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .service-main-image {
          border-radius: 12px;
          overflow: visible;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          position: relative;
          aspect-ratio: 4/5;
          max-height: 540px;
        }

        .service-main-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: 12px;
        }

        .service-badge {
          position: absolute;
          top: 15px;
          left: 15px;
          width: 40px;
          height: 40px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          
          color: var(--black);
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .service-arrow-btn {
          position: absolute;
          top: 50%;
          right: -55px;
          transform: translateY(-50%);
          width: 110px;
          height: 110px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(60, 60, 60, 0.95) 0%, rgba(30, 30, 30, 0.98) 100%);
          border: 1px solid rgba(255,255,255,0.1);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
          box-shadow: 0 10px 40px rgba(0,0,0,0.4);
        }

        .service-arrow-btn:hover {
          background: linear-gradient(135deg, rgba(80, 80, 80, 0.95) 0%, rgba(40, 40, 40, 0.98) 100%);
          transform: translateY(-50%) scale(1.05);
          box-shadow: 0 15px 50px rgba(0,0,0,0.5);
        }

        .service-arrow-btn .icon {
          font-size: 28px;
        }

        .service-info {
          animation: slideInUp 0.6s ease;
          padding: 0 20px;
        }

        @keyframes slideInUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        .service-title {
          font-size: 32px;
          font-weight: 600;
          margin-bottom: 14px;
          letter-spacing: -0.02em;
        }

        .service-desc {
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .service-list {
          margin-bottom: 20px;
        }

        .service-list li {
          padding: 4px 0;
          font-size: 14px;
        }

        .br-line {
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 16px 0;
        }

        .service-preview-wrap {
          animation: slideInRight 0.6s ease;
          width: 100%;
        }

        @keyframes slideInRight {
          from { 
            opacity: 0; 
            transform: translateX(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateX(0); 
          }
        }

        .service-preview {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s ease;
          border: 2px solid rgba(255,255,255,0.1);
          aspect-ratio: 4/5;
          max-height: 380px;
        }

        .service-preview:hover {
          border-color: var(--primary);
          transform: scale(1.02);
        }

        .preview-image {
          position: relative;
          overflow: hidden;
          height: 100%;
        }

        .preview-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .service-preview:hover .preview-image img {
          transform: scale(1.05);
        }

        .preview-image::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%);
        }

        .preview-label {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px;
          z-index: 1;
        }

        .preview-label span {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--primary);
          display: block;
          margin-bottom: 4px;
        }

        .preview-label p {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }

        .scroll-hint {
          text-align: center;
          padding-top: 20px;
          flex-shrink: 0;
        }

        .scroll-hint span {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.4);
          display: block;
          margin-bottom: 10px;
        }

        .scroll-indicator {
          width: 24px;
          height: 40px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 12px;
          margin: 0 auto;
          position: relative;
        }

        .scroll-indicator .dot {
          width: 4px;
          height: 8px;
          background: var(--primary);
          border-radius: 2px;
          position: absolute;
          left: 50%;
          top: 8px;
          transform: translateX(-50%);
          animation: scrollDot 1.5s ease-in-out infinite;
        }

        @keyframes scrollDot {
          0%, 100% { top: 8px; opacity: 1; }
          50% { top: 24px; opacity: 0.3; }
        }

        @media (max-width: 1199px) {
          .service-grid {
            grid-template-columns: 45% 55%;
          }

          .service-col-preview {
            display: none;
          }

          .service-info {
            padding: 0;
          }
        }

        @media (max-width: 991px) {
          .service-layout {
            padding: 60px 0 40px;
          }

          .service-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .service-col-image,
          .service-col-info {
            justify-content: center;
          }

          .service-title {
            font-size: 28px;
          }

          .service-image-wrap {
            margin-bottom: 0;
            max-width: 400px;
          }

          .service-main-image {
            max-height: 400px;
          }
        }

        @media (max-width: 767px) {
          .s-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }

          .service-title {
            font-size: 24px;
          }

          .service-desc {
            font-size: 14px;
          }

          .scroll-hint {
            display: none;
          }

          .service-main-image {
            max-height: 350px;
          }
        }
      `}</style>
    </section>
  )
}
