'use client'

import { useEffect, useRef, useState } from 'react'

const experiences = [
  {
    year: '2023 - Present',
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovation Corp',
    description: 'Leading development of enterprise-scale applications using React, Node.js, and cloud infrastructure. Mentoring junior developers and architecting scalable solutions.',
    technologies: ['React', 'Node.js', 'AWS', 'TypeScript'],
    type: 'full-time',
  },
  {
    year: '2021 - 2023',
    title: 'Full Stack Developer',
    company: 'Digital Solutions Inc',
    description: 'Developed and maintained multiple web applications. Implemented CI/CD pipelines and improved application performance by 40%.',
    technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker'],
    type: 'full-time',
  },
  {
    year: '2019 - 2021',
    title: 'Frontend Developer',
    company: 'Creative Agency',
    description: 'Built responsive and interactive user interfaces for various clients. Collaborated with designers to implement pixel-perfect designs.',
    technologies: ['JavaScript', 'React', 'SCSS', 'Figma'],
    type: 'full-time',
  },
  {
    year: '2018 - 2019',
    title: 'Junior Developer',
    company: 'Startup Labs',
    description: 'Started my professional journey building web applications and learning best practices in software development.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
    type: 'internship',
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' }
    )

    const items = sectionRef.current?.querySelectorAll('.exp-card, .timeline-marker')
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="section-experience" id="experienceScroll">
      {/* Background */}
      <div className="experience-bg">
        <div className="bg-gradient-top"></div>
        <div className="bg-gradient-bottom"></div>
        <div className="bg-lines">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-line" style={{ left: `${20 + i * 15}%` }}></div>
          ))}
        </div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container position-relative">
        {/* Header */}
        <div className="exp-header">
          <div className="header-content">
            <h6 className="mini-title">CAREER PATH</h6>
            <h2 className="title">
              Professional <span className="text-primary">Experience</span>
            </h2>
            <p className="subtitle">
              A journey of continuous growth and innovation
            </p>
          </div>
          <div className="header-stats">
            <div className="stat-box">
              <span className="stat-number">6+</span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">4</span>
              <span className="stat-label">Companies</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          {/* Timeline Line */}
          <div className="timeline-track">
            <div
              className="timeline-progress"
              style={{ height: `${((activeIndex + 1) / experiences.length) * 100}%` }}
            ></div>
          </div>

          {/* Experience Cards */}
          <div className="exp-cards">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`exp-card ${index === activeIndex ? 'active' : ''} ${index < activeIndex ? 'passed' : ''}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {/* Timeline Marker */}
                <div className="timeline-marker">
                  <div className="marker-dot">
                    <span className="dot-inner"></span>
                  </div>
                  <div className="marker-year">{exp.year.split(' - ')[0]}</div>
                </div>

                {/* Card Content */}
                <div className="card-wrapper">
                  <div className="card-glow"></div>
                  <div className="card-content">
                    {/* Card Header */}
                    <div className="card-header">
                      <div className="card-badge">
                        {exp.type === 'full-time' ? 'Full-time' : 'Internship'}
                      </div>
                      <span className="card-year">{exp.year}</span>
                    </div>

                    {/* Card Body */}
                    <div className="card-body">
                      <h3 className="card-title">{exp.title}</h3>
                      <p className="card-company">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                          <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                        {exp.company}
                      </p>
                      <p className="card-desc">{exp.description}</p>
                    </div>

                    {/* Card Footer */}
                    <div className="card-footer">
                      <div className="tech-stack">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>

                    {/* Card Arrow */}
                    <div className="card-arrow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .section-experience {
          position: relative;
          padding: 120px 0;
          overflow: hidden;
          background: linear-gradient(180deg, var(--bg-1) 0%, #0a0a0a 100%);
        }

        /* Background Styles */
        .experience-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .bg-gradient-top {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 300px;
          background: linear-gradient(180deg, rgba(7, 196, 44, 0.08) 0%, transparent 100%);
        }

        .bg-gradient-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 300px;
          background: linear-gradient(0deg, rgba(7, 196, 44, 0.05) 0%, transparent 100%);
        }

        .bg-lines {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .bg-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 1px;
          background: linear-gradient(180deg,
            transparent 0%,
            rgba(255, 255, 255, 0.03) 20%,
            rgba(255, 255, 255, 0.03) 80%,
            transparent 100%
          );
        }

        .floating-shapes {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
        }

        .shape-1 {
          width: 400px;
          height: 400px;
          background: rgba(7, 196, 44, 0.15);
          top: 10%;
          right: -10%;
          animation: float 20s ease-in-out infinite;
        }

        .shape-2 {
          width: 300px;
          height: 300px;
          background: rgba(7, 196, 44, 0.1);
          bottom: 20%;
          left: -5%;
          animation: float 25s ease-in-out infinite reverse;
        }

        .shape-3 {
          width: 200px;
          height: 200px;
          background: rgba(7, 196, 44, 0.12);
          top: 50%;
          left: 30%;
          animation: float 18s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -30px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(20px, 10px) scale(1.05); }
        }

        /* Header Styles */
        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 80px;
          gap: 40px;
        }

        .mini-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: var(--primary);
          margin-bottom: 12px;
          text-transform: uppercase;
        }

        .title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .subtitle {
          font-size: 18px;
          color: rgba(255, 255, 255, 0.5);
          max-width: 400px;
        }

        .header-stats {
          display: flex;
          gap: 24px;
        }

        .stat-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 24px 32px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-box:hover {
          border-color: var(--primary);
          background: rgba(7, 196, 44, 0.05);
        }

        .stat-number {
          display: block;
          font-size: 36px;
          font-weight: 700;
          color: var(--primary);
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* Timeline Styles */
        .experience-timeline {
          position: relative;
          display: flex;
          gap: 60px;
        }

        .timeline-track {
          position: absolute;
          left: 140px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 2px;
        }

        .timeline-progress {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          background: linear-gradient(180deg, var(--primary) 0%, rgba(7, 196, 44, 0.3) 100%);
          border-radius: 2px;
          transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .exp-cards {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        /* Experience Card */
        .exp-card {
          display: flex;
          gap: 40px;
          position: relative;
          opacity: 0;
          transform: translateX(-30px);
          transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
                      transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .exp-card.animate-in {
          opacity: 1;
          transform: translateX(0);
        }

        .timeline-marker {
          display: flex;
          align-items: center;
          gap: 20px;
          flex-shrink: 0;
          width: 140px;
        }

        .marker-dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--bg-1);
          border: 2px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .exp-card.active .marker-dot,
        .exp-card.passed .marker-dot {
          border-color: var(--primary);
          box-shadow: 0 0 20px rgba(7, 196, 44, 0.4);
        }

        .dot-inner {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .exp-card.active .dot-inner,
        .exp-card.passed .dot-inner {
          background: var(--primary);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(7, 196, 44, 0.4); }
          50% { transform: scale(1.2); box-shadow: 0 0 10px 5px rgba(7, 196, 44, 0); }
        }

        .marker-year {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.4);
          transition: color 0.3s ease;
        }

        .exp-card.active .marker-year {
          color: var(--primary);
        }

        /* Card Wrapper */
        .card-wrapper {
          flex: 1;
          position: relative;
        }

        .card-glow {
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: linear-gradient(135deg, var(--primary) 0%, transparent 50%);
          border-radius: 21px;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .exp-card.active .card-glow {
          opacity: 1;
        }

        .card-content {
          position: relative;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 32px;
          transition: border-color 0.4s ease, background 0.4s ease, transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .exp-card:hover .card-content,
        .exp-card.active .card-content {
          border-color: rgba(7, 196, 44, 0.3);
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.03) 100%);
          transform: translateX(8px);
        }

        /* Card Header */
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .card-badge {
          padding: 6px 14px;
          background: rgba(7, 196, 44, 0.15);
          color: var(--primary);
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: 20px;
        }

        .card-year {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.4);
        }

        /* Card Body */
        .card-body {
          margin-bottom: 24px;
        }

        .card-title {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
          transition: color 0.3s ease;
        }

        .exp-card:hover .card-title,
        .exp-card.active .card-title {
          color: var(--primary);
        }

        .card-company {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 16px;
        }

        .card-company svg {
          color: var(--primary);
        }

        .card-desc {
          font-size: 15px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.5);
        }

        /* Card Footer */
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-tag {
          padding: 6px 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: var(--primary);
          color: var(--black);
          border-color: var(--primary);
        }

        /* Card Arrow */
        .card-arrow {
          position: absolute;
          right: 32px;
          top: 50%;
          transform: translateY(-50%) translateX(-10px);
          opacity: 0;
          transition: all 0.4s ease;
          color: var(--primary);
        }

        .exp-card:hover .card-arrow,
        .exp-card.active .card-arrow {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        /* Responsive */
        @media (max-width: 991px) {
          .section-experience {
            padding: 80px 0;
          }

          .exp-header {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 60px;
          }

          .header-stats {
            width: 100%;
          }

          .stat-box {
            flex: 1;
          }

          .timeline-track {
            left: 10px;
          }

          .exp-card {
            flex-direction: column;
            gap: 16px;
            padding-left: 40px;
          }

          .timeline-marker {
            position: absolute;
            left: 0;
            top: 0;
            width: auto;
            flex-direction: column;
            gap: 8px;
          }

          .marker-year {
            display: none;
          }

          .card-content {
            padding: 24px;
          }
        }

        @media (max-width: 767px) {
          .section-experience {
            padding: 60px 0;
          }

          .title {
            font-size: 32px;
          }

          .subtitle {
            font-size: 16px;
          }

          .stat-box {
            padding: 16px 20px;
          }

          .stat-number {
            font-size: 28px;
          }

          .card-title {
            font-size: 20px;
          }

          .card-desc {
            font-size: 14px;
          }

          .card-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
