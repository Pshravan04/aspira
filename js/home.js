/* =====================================================
   ASPIRA — HOME PAGE GSAP ANIMATIONS
   Cinematic Hero, Floating Building, Scroll Scenes
   ===================================================== */

if (window.loaderDone) {
  initHomeAnimations();
} else {
  window.addEventListener('loaderDone', initHomeAnimations);
}
// Also run directly if page loads without loader animation
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (!document.querySelector('.loader')) initHomeAnimations();
}

function initHomeAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── HERO ENTRANCE ───────────────────────────────── //
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  // Draw architectural lines
  const archPaths = document.querySelectorAll('.hero__arch-svg path, .hero__arch-svg line');
  archPaths.forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 500;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len
    });
  });

  heroTl
    .to('.hero__arch-svg path', {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.15,
      ease: 'power2.inOut'
    }, 0)
    .to('.hero__arch-svg line', {
      strokeDashoffset: 0,
      duration: 1.8,
      stagger: 0.1,
      ease: 'power2.inOut'
    }, 0.3)

    // Building emerges
    .fromTo('.hero__building', {
      opacity: 0,
      scale: 0.88,
      filter: 'blur(20px)',
      y: 60
    }, {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      y: 0,
      duration: 2.2,
      ease: 'expo.out'
    }, 0.2)

    // Top line appears
    .to('.hero__top-line', {
      opacity: 1,
      x: 0,
      duration: 1.2
    }, 0.7)

    // Headline lines appear
    .to('.hero__headline .line-inner', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.12,
    }, 0.6)

    // Subtext
    .to('.hero__subtext', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.1)

    // Actions
    .to('.hero__actions', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.3)

    // Metrics strip
    .to('.hero__metrics', {
      opacity: 1,
      duration: 0.9,
    }, 1.4)

    // Scroll indicator
    .to('.hero__scroll', {
      opacity: 1,
      duration: 0.6,
    }, 1.6);

  // Set initial centering for wrapper so GSAP maintains translate(-50%, -50%)
  gsap.set('.hero__building-wrap', { xPercent: -50, yPercent: -50, x: 0, y: 0 });

  // ── FLOATING & INTERACTIVE BUILDING ──────────────── //
  const building = document.querySelector('.hero__building');
  if (building) {
    // Start floating and mouse interactions after the entrance timeline finishes
    heroTl.eventCallback("onComplete", () => {
      // Gentle floating animation
      gsap.to(building, {
        y: -20,
        rotation: 0.8,
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });

      // Cursor parallax on interactive wrapper
      document.addEventListener('mousemove', (e) => {
        const xP = (e.clientX / window.innerWidth  - 0.5) * 35;
        const yP = (e.clientY / window.innerHeight - 0.5) * 20;
        gsap.to('.hero__building-interactive', {
          x: xP,
          y: yP,
          duration: 1.8,
          ease: 'power3.out'
        });
      });
    });
  }

  // ── HERO SCROLL PARALLAX ────────────────────────── //
  gsap.to('.hero__building-wrap', {
    y: 150,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    }
  });

  gsap.to('.hero__content-top, .hero__content-bottom', {
    y: 80,
    opacity: 0.4,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '70% top',
      scrub: 1
    }
  });

  // ── ABOUT PREVIEW ───────────────────────────────── //
  
  // Left content
  const aboutHeading = document.querySelector('.about-preview__heading');
  if (aboutHeading) {
    splitReveal(aboutHeading, '.about-preview', 'top 75%');
  }

  gsap.from('.about-preview__text, .btn--read-more', {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.about-preview__content',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // Staggered images reveal
  const tlImages = gsap.timeline({
    scrollTrigger: {
      trigger: '.about-preview__images',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // Start them from a central point, stacked directly on top of each other
  tlImages.from('.about-img', {
    opacity: 0,
    scale: 0.8,
    rotation: 0,
    x: 0,
    y: 0,
    duration: 1.2,
    stagger: 0.1,
    ease: 'back.out(1.2)'
  });

  // Grid reveal
  gsap.from('.about-grid__item', {
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-grid',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // ── SERVICES ───────────────────────────────────── //
  const servicesHeading = document.querySelector('.services-home__heading');
  if (servicesHeading) {
    splitReveal(servicesHeading, '.services-home', 'top 75%');
  }

  gsap.from('.service-card', {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.services-home__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── PROJECTS HORIZONTAL PINNED SCROLL ────────────── //
  const track = document.getElementById('proj-track');
  const projHeading = document.querySelector('.projects-home__heading');
  
  if (projHeading) {
    splitReveal(projHeading, '.projects-home', 'top 75%');
  }

  if (track && window.innerWidth > 1024) {
    // Style adjustments for GSAP pinned horizontal scroll on desktop
    track.style.overflowX = 'visible';
    track.style.scrollSnapType = 'none';
    
    // Ensure parent hides overflow
    const parent = track.parentElement;
    if (parent) parent.style.overflow = 'hidden';

    // Stagger fade-in of cards first
    gsap.from('.project-card', {
      opacity: 0,
      y: 60,
      duration: 1.2,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.projects-home',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });

    // Pinned horizontal animation
    const getScrollAmount = () => track.scrollWidth - window.innerWidth;
    
    gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.projects-scroll',
        pin: true,
        scrub: true,
        start: 'center center',
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true,
      }
    });
  } else {
    // Simple fade-in for mobile/native scroll
    gsap.from('.project-card', {
      opacity: 0,
      x: 40,
      duration: 1,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.projects-scroll__track',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }

  // ── WHY ASPIRA METRICS ──────────────────────────── //
  gsap.utils.toArray('.why-metric__value[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power3.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + suffix;
          }
        });
      }
    });
  });

  gsap.from('.why-feature', {
    opacity: 0,
    x: 40,
    duration: 1,
    stagger: 0.1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.why-aspira__features',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── PROCESS VERTICAL SCROLL ─────────────────────── //
  const processSteps = gsap.utils.toArray('.process-step');
  const processImages = gsap.utils.toArray('.process__img');

  if (processSteps.length > 0) {
    // Desktop smooth pin for the image container
    let mm = gsap.matchMedia();
    mm.add("(min-width: 1025px)", () => {
      ScrollTrigger.create({
        trigger: '.process__media-container',
        start: 'top 15%', // Pins when the image reaches 15% from the top
        endTrigger: '.process__layout',
        end: 'bottom bottom', // Unpins when the section ends
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true
      });
    });

    // Progress Line Fill
    gsap.to('.process__line-v-fill', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.process__scrolling',
        start: 'top center',
        end: 'bottom center',
        scrub: true
      }
    });

    processSteps.forEach((step, i) => {
      // Fade in text
      gsap.fromTo(step, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Trigger image crossfade and active dot
      ScrollTrigger.create({
        trigger: step,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => activateStep(i),
        onEnterBack: () => activateStep(i),
      });
    });

    function activateStep(index) {
      processSteps.forEach((s, i) => {
        if (i === index) s.classList.add('active');
        else s.classList.remove('active');
      });
      processImages.forEach((img, i) => {
        if (i === index) img.classList.add('process__img--active');
        else img.classList.remove('process__img--active');
      });
    }
  }
}

// ── SPLIT TEXT REVEAL HELPER ──────────────────────── //
function splitReveal(el, triggerSel, startPos) {
  if (!el || typeof SplitText === 'undefined') return;
  try {
    const split = new SplitText(el, { type: 'lines', linesClass: 'line-wrapper' });
    split.lines.forEach(line => {
      const inner = document.createElement('span');
      inner.className = 'line-inner';
      inner.innerHTML = line.innerHTML;
      line.innerHTML = '';
      line.style.overflow = 'hidden';
      line.appendChild(inner);
    });

    gsap.from(el.querySelectorAll('.line-inner'), {
      y: '110%',
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: startPos || 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  } catch(e) {
    // Fallback if SplitText not available
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: startPos || 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }
}
