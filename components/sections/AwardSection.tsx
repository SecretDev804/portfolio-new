/* eslint-disable @next/next/no-img-element */
export default function AwardSection() {
  return (
    <section className="section-award flat-spacing">
      <div className="container">
        <div className="row">
          <div className="col-md-5 ms-auto">
            <div className="col-right">
              <h6 className="mini-title text-caption text-white-64">
                AWARDS
              </h6>
              <h5 className="fw-normal letter-space--2 text-color-change">
                Since 2020, my work has been honored by leading design platforms around the world. Each award represents a
                project where creativity, precision, and impact came together.
              </h5>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-5">
            <div className="col-left">
              <p className="desc text-white-64 mini-title">
                157 industry awards. <br />
                Bold ideas. Flawless execution.
              </p>
              <div dir="ltr" className="swiper tf-swiper" data-preview="3" data-tablet="3" data-mobile="3" data-mobile-sm="3"
                data-loop="true" data-auto="true" data-delay="1000" data-speed="1000" data-direction="vertical" data-space="4">
                <div className="swiper-wrapper">
                  {/* item 1 */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      Behance
                      <span className="text-body-1 letter-space--1">x28</span>
                    </div>
                  </div>
                  {/* item 2 */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      Awwwards
                      <span className="text-body-1 letter-space--1">x41</span>
                    </div>
                  </div>
                  {/* item 3 */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      CSS Design Awards
                      <span className="text-body-1 letter-space--1">x67</span>
                    </div>
                  </div>
                  {/* item 1 clone */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      Behance
                      <span className="text-body-1 letter-space--1">x28</span>
                    </div>
                  </div>
                  {/* item 2 clone */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      Awwwards
                      <span className="text-body-1 letter-space--1">x41</span>
                    </div>
                  </div>
                  {/* item 3 clone */}
                  <div className="swiper-slide">
                    <div className="award-item h4 letter-space--2">
                      CSS Design Awards
                      <span className="text-body-1 letter-space--1">x67</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap-flip-image flat-spacing">
        <div className="container">
          <div className="flip-image-list gsap-anime-2">
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-1.jpg" alt="Image" />
            </div>
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-2.jpg" alt="Image" />
            </div>
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-3.jpg" alt="Image" />
            </div>
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-4.jpg" alt="Image" />
            </div>
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-5.jpg" alt="Image" />
            </div>
            <div className="flip-image">
              <img loading="lazy" width="300" height="300" src="/assets/images/section/award-6.jpg" alt="Image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
