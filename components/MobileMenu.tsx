'use client'

import Link from 'next/link'

export default function MobileMenu() {
  const handleClose = () => {
    document.querySelector('.offcanvas-menu')?.classList.remove('show')
    document.body.classList.remove('overflow-hidden')
  }

  return (
    <div className="offcanvas-menu">
      <div className="offcanvas-content">
        <div className="container h-100">
          <div className="offcanvas-content_wrapin">
            <div className="canvas_head">
              <Link href="/" className="logo-site">
                <i className="icon icon-davies-logo"></i>
              </Link>
              <div className="btn-mobile-menu close-mb-menu text-caption link" onClick={handleClose}>
                <i className="icon icon-close"></i>
                CLOSE
              </div>
            </div>
            <div className="canvas_center">
              <ul className="nav-ul-mb">
                <li>
                  <div className="item close-mb-menu" onClick={handleClose}>
                    <a href="#workScroll" className="mb-menu-link text-display-1">
                      <span className="text">Works</span>
                      <div className="infiniteSlide_text_main">
                        <div className="infiniteSlide infiniteSlide_text" data-clone="5">
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Works
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Works
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Works
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </li>
                <li>
                  <div className="item close-mb-menu" onClick={handleClose}>
                    <a href="#aboutScroll" className="mb-menu-link text-display-1">
                      <span className="text">About</span>
                      <div className="infiniteSlide_text_main">
                        <div className="infiniteSlide infiniteSlide_text" data-clone="5">
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View About
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View About
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View About
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </li>
                <li>
                  <div className="item close-mb-menu" onClick={handleClose}>
                    <a href="#serviceScroll" className="mb-menu-link text-display-1">
                      <span className="text">Services</span>
                      <div className="infiniteSlide_text_main">
                        <div className="infiniteSlide infiniteSlide_text" data-clone="5">
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Services
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Services
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Services
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </li>
                <li>
                  <div className="item close-mb-menu" onClick={handleClose}>
                    <a href="#contactScroll" className="mb-menu-link text-display-1">
                      <span className="text">Contact</span>
                      <div className="infiniteSlide_text_main">
                        <div className="infiniteSlide infiniteSlide_text" data-clone="5">
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Contact
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Contact
                          </p>
                          <p className="text-body-2 letter-space--1">
                            <span className="text-primary">//</span> View Contact
                          </p>
                        </div>
                      </div>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="canvas_foot">
              <div className="left">
                <a href="mailto:davies@gmail.com" className="link text-caption">DAVIES@GMAIL.COM</a>
                <p className="text-caption">
                  CUP <span className="clock"></span>
                </p>
              </div>
              <div className="right">
                <a href="#" className="tf-link-icon text-caption link">
                  <i className="icon icon-arrow-top-right"></i>
                  TWITTER (X)
                </a>
                <a href="#" className="tf-link-icon text-caption link">
                  <i className="icon icon-arrow-top-right"></i>
                  DRIBBBLE
                </a>
                <a href="#" className="tf-link-icon text-caption link">
                  <i className="icon icon-arrow-top-right"></i>
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
