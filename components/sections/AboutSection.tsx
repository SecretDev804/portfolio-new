'use client'

/* eslint-disable @next/next/no-img-element */
export default function AboutSection() {
  return (
    <section className="section-about-me flat-spacing" id="aboutScroll">
      <div className="s-img-bg">
        <img loading="lazy" width="1440" height="906" src="/assets/images/section/bg-about.jpg" alt="Background" />
      </div>
      <div className="container position-relative z-5">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="col-left mb-lg-0">
              <div className="about-profile">
                <div className="profile-image">
                  <img
                    loading="lazy"
                    src="/assets/images/section/about-profile.jpg"
                    alt="Profile"
                  />
                </div>
                <div className="profile-info">
                  <h4 className="name">Your Name</h4>
                  <p className="role text-primary">Full Stack Developer</p>
                </div>
              </div>
              <div className="signature">
                <img loading="lazy" width="111" height="40" src="/assets/images/logo/davies-small.svg" alt="Image" />
              </div>
            </div>
          </div>
          <div className="offset-lg-1 col-lg-6 offset-xl-2 col-xl-5">
            <div className="col-right">
              <h6 className="mini-title text-caption text-white-64">
                ABOUT ME
              </h6>
              <div className="text-color-change">
                <h5 className="desc letter-space--2 fw-normal">
                  I&apos;m a full-stack developer passionate about creating scalable,
                  efficient, and user-friendly applications that solve real-world problems.
                </h5>
              </div>
              <div className="br-line"></div>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-profile {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          backdrop-filter: blur(10px);
        }
        .profile-image {
          width: 200px;
          height: 200px;
          margin: 0 auto 24px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--primary);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .profile-info .name {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
        }
        .profile-info .role {
          font-size: 14px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .about-stats {
          display: flex;
          gap: 40px;
          margin-top: 30px;
        }
        .stat-item {
          text-align: center;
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
          font-size: 13px;
          color: rgba(255, 255, 255, 0.64);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        @media (max-width: 991px) {
          .about-profile {
            max-width: 320px;
            margin: 0 auto 40px;
          }
          .about-stats {
            justify-content: center;
          }
        }
        @media (max-width: 767px) {
          .profile-image {
            width: 150px;
            height: 150px;
          }
          .about-stats {
            flex-wrap: wrap;
            gap: 24px;
          }
          .stat-number {
            font-size: 28px;
          }
        }
      `}</style>
    </section>
  )
}
