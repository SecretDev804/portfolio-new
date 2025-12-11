/* eslint-disable @next/next/no-img-element */
export default function FeatureSection() {
  return (
    <section className="section-feature flat-spacing tf-btn-swiper-main">
      <div className="container">
        <div className="s-header">
          <h2 className="text-display-2 fw-semibold letter-space--3 effectFade fadeUp">
            Featured Templates
          </h2>
          <a href="#" className="tf-btn">
            BROWSE ALL
          </a>
        </div>
        <div className="position-relative">
          <div dir="ltr" className="swiper tf-swiper swiper-feature" data-preview="2" data-tablet="2" data-mobile-sm="1" data-mobile="1"
            data-space-lg="40" data-space-md="30" data-space="15" data-pagination="1" data-pagination-sm="1" data-pagination-md="2"
            data-pagination-lg="2">
            <div className="swiper-wrapper">
              {/* item 1 */}
              <div className="swiper-slide">
                <div className="wg-feature-v01 hover-img main-mouse-hover">
                  <a href="#" className="feature-image img-style">
                    <img loading="lazy" width="628" height="471" src="/assets/images/section/feature-1.jpg" alt="Image" />
                  </a>
                  <div className="feature-content">
                    <div className="info">
                      <p className="tag text-white-64 letter-space--1">Portfolio</p>
                      <h5 className="name letter-space--2">
                        <a href="#" className="link">Portz</a>
                      </h5>
                    </div>
                    <h5 className="price letter-space--2 text-primary">$49</h5>
                  </div>
                  <div className="tf-mouse">
                    <a href="#" className="action tf-btn-2">
                      <i className="icon icon-arrow-long-right"></i>
                    </a>
                  </div>
                </div>
              </div>
              {/* item 2 */}
              <div className="swiper-slide">
                <div className="wg-feature-v01 hover-img main-mouse-hover">
                  <a href="#" className="feature-image img-style">
                    <img loading="lazy" width="628" height="471" src="/assets/images/section/feature-2.jpg" alt="Image" />
                  </a>
                  <div className="feature-content">
                    <div className="info">
                      <p className="tag text-white-64 letter-space--1">Agency</p>
                      <h5 className="name letter-space--2">
                        <a href="#" className="link">Agenz</a>
                      </h5>
                    </div>
                    <h5 className="price letter-space--2 text-primary">$49</h5>
                  </div>
                  <div className="tf-mouse">
                    <a href="#" className="action tf-btn-2">
                      <i className="icon icon-arrow-long-right"></i>
                    </a>
                  </div>
                </div>
              </div>
              {/* item 3 */}
              <div className="swiper-slide main-mouse-hover">
                <div className="wg-feature-v01 hover-img">
                  <a href="#" className="feature-image img-style">
                    <img loading="lazy" width="628" height="471" src="/assets/images/section/feature-1.jpg" alt="Image" />
                  </a>
                  <div className="feature-content">
                    <div className="info">
                      <p className="tag text-white-64 letter-space--1">Portfolio</p>
                      <h5 className="name letter-space--2">
                        <a href="#" className="link">Portz</a>
                      </h5>
                    </div>
                    <h5 className="price letter-space--2 text-primary">$49</h5>
                  </div>
                  <div className="tf-mouse">
                    <a href="#" className="action tf-btn-2">
                      <i className="icon icon-arrow-long-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="group-btn-slider">
              <div className="btn-nav-swiper text-caption fw-medium link nav-prev-swiper">
                <i className="icon icon-arrow-long-left"></i>
                PREV
              </div>
              <div className="btn-nav-swiper text-caption fw-medium link nav-next-swiper">
                NEXT
                <i className="icon icon-arrow-long-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
