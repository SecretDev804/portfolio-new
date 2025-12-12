/* eslint-disable @next/next/no-img-element */
'use client'

import { useEffect, useRef } from 'react'

const skillCategories = [
  {
    title: 'Languages',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    skills: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Perl'],
  },
  {
    title: 'Frontend',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="9" y1="21" x2="9" y2="9"></line>
      </svg>
    ),
    skills: ['React', 'Vue.js', 'Angular', 'Next.js', 'Redux', 'Three.js', 'React Native', 'Tailwind CSS', 'Material UI'],
  },
  {
    title: 'Backend',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
      </svg>
    ),
    skills: ['Django', 'Flask', 'Node.js', 'Nest.js', 'Laravel', 'FastAPI', 'Express'],
  },
  {
    title: 'Databases',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'DynamoDB', 'Redis'],
  },
  {
    title: 'DevOps & Cloud',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
      </svg>
    ),
    skills: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Nginx'],
  },
  {
    title: 'AI & ML',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
        <rect x="9" y="9" width="6" height="6"></rect>
        <line x1="9" y1="1" x2="9" y2="4"></line>
        <line x1="15" y1="1" x2="15" y2="4"></line>
        <line x1="9" y1="20" x2="9" y2="23"></line>
        <line x1="15" y1="20" x2="15" y2="23"></line>
        <line x1="20" y1="9" x2="23" y2="9"></line>
        <line x1="20" y1="14" x2="23" y2="14"></line>
        <line x1="1" y1="9" x2="4" y2="9"></line>
        <line x1="1" y1="14" x2="4" y2="14"></line>
      </svg>
    ),
    skills: ['GPT-4', 'LangChain', 'TensorFlow', 'PyTorch', 'NLP', 'OpenAI API', 'Pinecone'],
  },
  {
    title: 'Other',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    ),
    skills: ['GIS', 'QGIS', 'ArcGIS', 'Mapbox', '2D/3D Design', 'GeoJSON', 'Git', 'Jira', 'Trello', 'Confluence'],
  },
]

export default function TechSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const cards = sectionRef.current?.querySelectorAll('.skill-card')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="section-skills" id="skillsScroll">
      <div className="skills-bg">
        <div className="bg-gradient"></div>
        <div className="bg-grid"></div>
      </div>

      <div className="container position-relative">
        <div className="s-header text-center">
          <h6 className="mini-title">TECHNICAL SKILLS</h6>
          <h2 className="title">
            A comprehensive toolkit for building <br className="d-none d-md-block" />
            modern, scalable applications
          </h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="skill-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="skill-card-header">
                <div className="skill-icon">
                  {category.icon}
                </div>
                <div className="skill-header-text">
                  <h5 className="skill-title">{category.title}</h5>
                  <span className="skill-count">
                    {category.skills.length} SKILLS
                  </span>
                </div>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span
                    key={skill}
                    className="skill-tag"
                    style={{ transitionDelay: `${i * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .section-skills {
          position: relative;
          padding: 120px 0;
          overflow: hidden;
        }

        .skills-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 0;
        }

        .bg-gradient {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg,
            rgba(7, 196, 44, 0.03) 0%,
            transparent 30%,
            transparent 70%,
            rgba(7, 196, 44, 0.03) 100%
          );
        }

        .bg-grid {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
        }

        .s-header {
          margin-bottom: 60px;
          position: relative;
          z-index: 1;
        }

        .mini-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: var(--primary);
          margin-bottom: 16px;
          text-transform: uppercase;
        }

        .title {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.3;
          color: var(--white);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 24px;
          position: relative;
          z-index: 1;
        }

        @media (min-width: 576px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 992px) {
          .skills-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1400px) {
          .skills-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .skill-card {
          background: linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 28px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(30px);
        }

        .skill-card.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .skill-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--primary);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .skill-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 60px rgba(7, 196, 44, 0.1);
        }

        .skill-card:hover::before {
          transform: scaleX(1);
        }

        .skill-card-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 24px;
        }

        .skill-icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--primary) 0%, rgba(7, 196, 44, 0.6) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--black);
          flex-shrink: 0;
        }

        .skill-icon :global(svg) {
          width: 26px;
          height: 26px;
        }

        .skill-header-text {
          flex: 1;
          min-width: 0;
        }

        .skill-title {
          font-size: 22px;
          font-weight: 600;
          margin: 0 0 4px 0;
          letter-spacing: -0.02em;
        }

        .skill-count {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.05em;
          color: var(--primary);
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .skill-tag {
          padding: 8px 16px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          font-size: 14px;
          color: var(--white);
          transition: all 0.3s ease;
          cursor: default;
        }

        .skill-tag:hover {
          background: var(--primary);
          color: var(--black);
          border-color: var(--primary);
          transform: scale(1.05);
        }

        @media (max-width: 991px) {
          .section-skills {
            padding: 80px 0;
          }
        }

        @media (max-width: 767px) {
          .section-skills {
            padding: 60px 0;
          }

          .skill-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  )
}
