// Custom initialization script for Next.js
(function() {
  'use strict';
  
  function initAll() {
    // Remove preloader
    var preloader = document.querySelector('.preloader');
    if (preloader) {
      preloader.style.transition = 'opacity 0.5s ease';
      preloader.style.opacity = '0';
      setTimeout(function() {
        preloader.remove();
        runAnimations();
      }, 500);
    } else {
      runAnimations();
    }
  }

  function runAnimations() {
    // Initialize infinite slides
    if (typeof jQuery !== 'undefined' && jQuery.fn.infiniteslide) {
      jQuery('.infiniteSlide').each(function() {
        var $this = jQuery(this);
        var style = $this.data('style') || 'left';
        var clone = $this.data('clone') || 2;
        var speed = $this.data('speed') || 50;
        $this.infiniteslide({
          speed: speed,
          direction: style,
          clone: clone,
          pauseonhover: false,
        });
      });
    }

    // Initialize clock
    function updateClock() {
      var now = new Date();
      var timeString = now.toLocaleTimeString('en-GB');
      document.querySelectorAll('.clock').forEach(function(el) {
        el.textContent = timeString;
      });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Initialize cursor trail
    initCursorTrail();

    // Initialize go top button
    initGoTop();

    // Initialize mobile menu
    initMobileMenu();

    // Initialize click active for tech stack
    initClickActive();

    // Initialize GSAP animations if available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      initGsapAnimations();
    }

    // Initialize Swiper sliders
    initSwipers();

    // Initialize Slick sliders
    initSlickSliders();
  }

  function initCursorTrail() {
    var canvas = document.getElementById('trail');
    if (!canvas) return;
    
    var ctx = canvas.getContext('2d');
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    var points = [];
    var ripples = [];

    window.addEventListener('resize', function() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    });

    window.addEventListener('mousemove', function(e) {
      points.push({ x: e.clientX, y: e.clientY });
      if (points.length > 10) points.shift();
    });

    window.addEventListener('click', function(e) {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 0, alpha: 1 });
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (var i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        var last = points[points.length - 1];
        var grad = ctx.createLinearGradient(points[0].x, points[0].y, last.x, last.y);
        grad.addColorStop(0, 'black');
        grad.addColorStop(1, 'white');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ripples.forEach(function(r) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,' + r.alpha + ')';
        ctx.lineWidth = 2;
        ctx.stroke();
        r.radius += 1;
        r.alpha -= 0.02;
      });
      ripples = ripples.filter(function(r) { return r.alpha > 0; });
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initGoTop() {
    var goTop = document.getElementById('goTop');
    if (!goTop) return;

    window.addEventListener('scroll', function() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var scrollPercent = (scrollTop / docHeight) * 100;
      var progressAngle = (scrollPercent / 100) * 360;

      var borderProgress = goTop.querySelector('.border-progress');
      if (borderProgress) {
        borderProgress.style.setProperty('--progress-angle', progressAngle + 'deg');
      }

      var footer = document.querySelector('.tf-footer');
      var windowBottom = scrollTop + window.innerHeight;
      var footerOffset = footer ? footer.offsetTop : Infinity;

      if (scrollTop > 100 && windowBottom < footerOffset) {
        goTop.classList.add('show');
      } else {
        goTop.classList.remove('show');
      }
    });

    goTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initMobileMenu() {
    document.querySelectorAll('.open-mb-menu').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelector('.offcanvas-menu')?.classList.add('show');
        document.body.classList.add('overflow-hidden');
      });
    });

    document.querySelectorAll('.close-mb-menu').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelector('.offcanvas-menu')?.classList.remove('show');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  function initClickActive() {
    document.querySelectorAll('.btn-active').forEach(function(btn) {
      btn.addEventListener('mouseenter', function() {
        document.querySelectorAll('.main-action-active .btn-active').forEach(function(b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
      });
    });
  }

  function initGsapAnimations() {
    // Fade animations
    document.querySelectorAll('.effectFade').forEach(function(el) {
      var fromVars = { autoAlpha: 0 };
      var toVars = { autoAlpha: 1, duration: 1, ease: 'power3.out' };

      if (el.classList.contains('fadeUp')) {
        fromVars.y = 50;
        toVars.y = 0;
      } else if (el.classList.contains('fadeRight')) {
        fromVars.x = 50;
        toVars.x = 0;
      } else if (el.classList.contains('fadeRotateX')) {
        fromVars.rotationX = 45;
        fromVars.yPercent = 100;
        toVars.rotationX = 0;
        toVars.yPercent = 0;
      } else if (el.classList.contains('fadeZoom')) {
        fromVars.scale = 0.8;
        toVars.scale = 1;
      }

      gsap.set(el, fromVars);
      gsap.to(el, Object.assign({}, toVars, {
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      }));
    });

    // Text color change animation
    if (typeof SplitText !== 'undefined') {
      document.querySelectorAll('.text-color-change').forEach(function(el) {
        var split = new SplitText(el, { type: 'words,chars', charsClass: 'char-wrapper' });
        gsap.set(split.chars, { color: '#FFFFFF52' });
        gsap.to(split.chars, {
          color: '#ffffff',
          stagger: { each: 0.03, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            end: 'bottom 20%',
            scrub: true,
          },
        });
      });
    }

    // Flip images animation
    var flipImages = document.querySelectorAll('.flip-image');
    if (flipImages.length > 0) {
      var parent = flipImages[0].parentElement;
      if (parent) {
        var isMobile = window.innerWidth < 767;
        var cardW = isMobile ? 150 : 325;
        var cardH = isMobile ? 150 : 325;
        var centerX = parent.clientWidth / 2 - cardW / 2;
        var centerY = parent.clientHeight / 2 - cardH / 2;

        flipImages.forEach(function(card, i) {
          card.style.position = 'absolute';
          card.style.zIndex = i + 1;
        });

        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.gsap-anime-2',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        tl.to(flipImages, {
          x: centerX,
          y: centerY,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
        }).to(flipImages, {
          x: function(i) {
            var offsets = isMobile ? [-180, -110, -40, 40, 110, 180] : [-400, -240, -80, 80, 240, 400];
            return centerX + (offsets[i] || 0);
          },
          y: function(i) {
            var offsets = isMobile ? [-120, -70, -25, 25, 70, 120] : [-300, -180, -60, 60, 180, 300];
            return centerY + (offsets[i] || 0);
          },
          rotation: -10,
          duration: 1,
          delay: 0.3,
        });
      }
    }
  }

  function initSwipers() {
    if (typeof Swiper === 'undefined') return;

    document.querySelectorAll('.tf-swiper').forEach(function(element) {
      var preview = element.dataset.preview || 1;
      var tablet = element.dataset.tablet || 1;
      var mobile = element.dataset.mobile || 1;
      var mobileSm = element.dataset.mobileSm || mobile;
      var spacing = parseInt(element.dataset.space) || 0;
      var spacingMd = parseInt(element.dataset.spaceMd) || spacing;
      var spacingLg = parseInt(element.dataset.spaceLg) || spacing;
      var loop = element.dataset.loop === 'true';
      var autoplay = element.dataset.auto === 'true';
      var delay = parseInt(element.dataset.delay) || 3000;
      var speed = parseInt(element.dataset.speed) || 800;
      var direction = element.dataset.direction || 'horizontal';
      var centered = element.dataset.center === 'true';

      var container = element.closest('.tf-btn-swiper-main') || element.closest('.container');

      new Swiper(element, {
        direction: direction,
        speed: speed,
        centeredSlides: centered,
        slidesPerView: parseFloat(mobile),
        spaceBetween: spacing,
        loop: loop,
        autoplay: autoplay ? { delay: delay, disableOnInteraction: false } : false,
        pagination: {
          el: element.querySelector('.tf-sw-pagination'),
          clickable: true,
        },
        navigation: {
          nextEl: container ? container.querySelector('.nav-next-swiper') : null,
          prevEl: container ? container.querySelector('.nav-prev-swiper') : null,
        },
        breakpoints: {
          575: { slidesPerView: parseFloat(mobileSm), spaceBetween: spacing },
          768: { slidesPerView: parseFloat(tablet), spaceBetween: spacingMd },
          1200: { slidesPerView: parseFloat(preview), spaceBetween: spacingLg },
        },
      });
    });
  }

  function initSlickSliders() {
    if (typeof jQuery === 'undefined' || typeof jQuery.fn.slick === 'undefined') return;

    var $ = jQuery;

    if ($('.section-selected-work').length && $('.slick-for').length) {
      var $for = $('.slick-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        asNavFor: '.slick-nav',
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2000,
      });

      $('.slick-nav').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        asNavFor: '.slick-for',
        vertical: true,
        verticalSwiping: true,
        centerMode: true,
        arrows: false,
        dots: false,
        infinite: true,
        focusOnSelect: true,
      });

      $('.section-selected-work .nav-prev-swiper').on('click', function() {
        $for.slick('slickPrev');
      });
      $('.section-selected-work .nav-next-swiper').on('click', function() {
        $for.slick('slickNext');
      });

      var $tags = $('.work-tag li');
      $for.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
        $tags.removeClass('active');
        $tags.eq(nextSlide).addClass('active');
        
        var $award = $('.image-award');
        if ((nextSlide + 1) % 3 === 0) {
          $award.addClass('active');
        } else {
          $award.removeClass('active');
        }
      });
      $tags.eq(0).addClass('active');
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(initAll, 100);
    });
  } else {
    setTimeout(initAll, 100);
  }

  // Also try on window load
  window.addEventListener('load', function() {
    setTimeout(initAll, 500);
  });
})();

