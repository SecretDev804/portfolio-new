'use client'

export default function HeroSection() {
  return (
    <div className="section-hero-v1">
      <div className="overlay"></div>
      <div className="bg-video">
        <video className="" muted autoPlay loop playsInline>
          <source src="/assets/images/video/corridor.webm" type="video/webm" />
        </video>
        <div className="video-overlay"></div>
        <div className="video-overlay-2"></div>
        <div className="video-overlay-2"></div>
      </div>
      <div className="content-wrap">
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className="col-left">
                <p className="hero-role">Senior Full Stack Developer</p>
                <div className="davies-large">
                  <div className="effectFade fadeRotateX">
                    DAVIES<span className="text-primary">_</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="col-right">
                <div className="top text-caption fw-medium d-flex justify-content-between align-items-center effectFade">
                  <p className="title text-has-dot">
                    <span className="br-dot"></span>
                    AVAILABLE FOR WORK
                  </p>
                  <span>© 2025</span>
                </div>
                <div className="bot">
                  <p className="desc text-white-64 effectFade fadeRight view-visible">
                    I craft bold brands and modern websites with purpose. Each detail balances design and usability for impact. My work adapts as your vision grows.
                  </p>
                  <div className="effectFade fadeRight view-visible">
                    <a href="#contactScroll" className="tf-btn">
                      START A PROJECT
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-role {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--primary);
          margin-bottom: 16px;
          padding-left: 4px;
        }

        @media (max-width: 767px) {
          .hero-role {
            font-size: 12px;
            margin-bottom: 12px;
          }
        }
      `}</style>
    </div>
  )
}
