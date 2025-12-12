'use client'

import { useEffect, useRef } from 'react'

const experiences = [
  {
    year: '2023 - Present',
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovation Corp',
    description: 'Leading development of enterprise-scale applications using React, Node.js, and cloud infrastructure. Mentoring junior developers and architecting scalable solutions.',
    technologies: ['React', 'Node.js', 'AWS', 'TypeScript'],
  },
  {
    year: '2021 - 2023',
    title: 'Full Stack Developer',
    company: 'Digital Solutions Inc',
    description: 'Developed and maintained multiple web applications. Implemented CI/CD pipelines and improved application performance by 40%.',
    technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker'],
  },
  {
    year: '2019 - 2021',
    title: 'Frontend Developer',
    company: 'Creative Agency',
    description: 'Built responsive and interactive user interfaces for various clients. Collaborated with designers to implement pixel-perfect designs.',
    technologies: ['JavaScript', 'React', 'SCSS', 'Figma'],
  },
  {
    year: '2018 - 2019',
    title: 'Junior Developer',
    company: 'Startup Labs',
    description: 'Started my professional journey building web applications and learning best practices in software development.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
]

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    )

    const items = timelineRef.current?.querySelectorAll('.timeline-item')
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-experience" id="experienceScroll">
      <div className="container">
        <div className="s-header">
          <h6 className="mini-title text-caption text-white-64">CAREER PATH</h6>
          <h2 className="title text-display-2 letter-space--3 fw-semibold">
            Experience
          </h2>
        </div>

        <div className="timeline-wrapper" ref={timelineRef}>
          <div className="timeline-line"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="timeline-dot">
                <span className="dot-inner"></span>
              </div>

              <div className="timeline-content">
                <div className="timeline-year">
                  <span>{exp.year}</span>
                </div>
                <div className="timeline-card">
                  <h3 className="timeline-title">{exp.title}</h3>
                  <p className="timeline-company">{exp.company}</p>
                  <p className="timeline-desc">{exp.description}</p>
                  <div className="timeline-tech">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .section-experience {
          padding: 120px 0;
          background: var(--bg-1);
          position: relative;
        }

        .s-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .mini-title {
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }

        .timeline-wrapper {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
        }

        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, var(--primary) 0%, rgba(255,255,255,0.1) 100%);
          transform: translateX(-50%);
        }

        .timeline-item {
          position: relative;
          width: 50%;
          padding: 0 40px 60px;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .timeline-item.animate-in {
          opacity: 1;
          transform: translateX(0) translateY(0);
        }

        .timeline-item.left {
          transform: translateX(-60px);
          left: 0;
          text-align: right;
          padding-right: 60px;
        }

        .timeline-item.right {
          left: 50%;
          text-align: left;
          padding-left: 60px;
          transform: translateX(60px);
        }

        .timeline-dot {
          position: absolute;
          top: 8px;
          width: 20px;
          height: 20px;
          background: var(--bg-1);
          border: 2px solid var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .timeline-item.left .timeline-dot {
          right: -10px;
        }

        .timeline-item.right .timeline-dot {
          left: -10px;
        }

        .dot-inner {
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }

        .timeline-year {
          margin-bottom: 12px;
        }

        .timeline-year span {
          display: inline-block;
          padding: 6px 16px;
          background: rgba(var(--primary-rgb), 0.15);
          color: var(--primary);
          font-size: 13px;
          font-weight: 600;
          border-radius: 20px;
          letter-spacing: 0.05em;
        }

        .timeline-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 28px;
          transition: all 0.3s ease;
        }

        .timeline-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(var(--primary-rgb), 0.3);
          transform: translateY(-4px);
        }

        .timeline-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 6px;
          color: var(--white);
          letter-spacing: -0.02em;
        }

        .timeline-company {
          font-size: 14px;
          color: var(--primary);
          margin-bottom: 14px;
          font-weight: 500;
        }

        .timeline-desc {
          font-size: 14px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.64);
          margin-bottom: 18px;
        }

        .timeline-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .timeline-item.left .timeline-tech {
          justify-content: flex-end;
        }

        .tech-tag {
          padding: 4px 12px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 6px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
          transition: all 0.2s ease;
        }

        .tech-tag:hover {
          background: rgba(var(--primary-rgb), 0.2);
          color: var(--primary);
        }

        @media (max-width: 991px) {
          .section-experience {
            padding: 80px 0;
          }

          .s-header {
            margin-bottom: 60px;
          }

          .timeline-line {
            left: 20px;
          }

          .timeline-item {
            width: 100%;
            padding: 0 0 40px 60px;
          }

          .timeline-item.left,
          .timeline-item.right {
            left: 0;
            text-align: left;
            padding-left: 60px;
            padding-right: 0;
          }

          .timeline-item.left .timeline-dot,
          .timeline-item.right .timeline-dot {
            left: 10px;
            right: auto;
          }

          .timeline-item.left .timeline-tech {
            justify-content: flex-start;
          }
        }

        @media (max-width: 767px) {
          .timeline-card {
            padding: 20px;
          }

          .timeline-title {
            font-size: 18px;
          }

          .timeline-desc {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  )
}
