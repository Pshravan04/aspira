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

  // ── ABOUT CREATIVE ───────────────────────────────── //
  const aboutCreativeHeading = document.querySelector('.about-creative__heading');
  if (aboutCreativeHeading) {
    splitReveal(aboutCreativeHeading, '.about-creative', 'top 75%');
  }

  gsap.from('.about-creative__text, .btn--read-more', {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.about-creative__left',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.about-mask-card', {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-creative__right',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // ── MARQUEE CREATIVE ─────────────────────────────── //
  gsap.to('.marquee-track', {
    xPercent: -30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.marquee-creative',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // ── SERVICES STACK ───────────────────────────────── //
  const servicesStackHeading = document.querySelector('.services-stack__heading');
  if (servicesStackHeading) {
    splitReveal(servicesStackHeading, '.services-stack', 'top 75%');
  }

  gsap.utils.toArray('.stack-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ── PROJECTS KINETIC (Cursor Follow) ─────────────── //
  const projKineticHeading = document.querySelector('.projects-kinetic__heading');
  if (projKineticHeading) {
    splitReveal(projKineticHeading, '.projects-kinetic', 'top 75%');
  }

  const cursorImgContainer = document.getElementById('cursor-img-container');
  const cursorImgTarget = document.getElementById('cursor-img-target');
  const projectItems = document.querySelectorAll('.project-list-item');
  const projectsListWrap = document.querySelector('.projects-list-wrap');

  if (cursorImgContainer && projectsListWrap) {
    // Initial State: Centered, closed shutter, blurred, scaled up
    gsap.set(cursorImgContainer, { xPercent: -50, yPercent: -50, opacity: 0, clipPath: 'inset(50% 0% 50% 0%)', filter: 'blur(15px)' });
    gsap.set(cursorImgTarget, { scale: 1.4 });

    let xTo = gsap.quickTo(cursorImgContainer, "x", {duration: 0.6, ease: "power3"});
    let yTo = gsap.quickTo(cursorImgContainer, "y", {duration: 0.6, ease: "power3"});

    projectsListWrap.addEventListener("mousemove", (e) => {
      const rect = projectsListWrap.getBoundingClientRect();
      xTo(e.clientX - rect.left);
      yTo(e.clientY - rect.top);
    });

    projectItems.forEach(item => {
      item.addEventListener("mouseenter", () => {
        const imgSrc = item.getAttribute("data-img");
        if (imgSrc) {
          cursorImgTarget.src = imgSrc;
        }
        // Shutter open, blur off, container appears
        gsap.to(cursorImgContainer, { 
          opacity: 1, 
          clipPath: 'inset(0% 0% 0% 0%)', 
          filter: 'blur(0px)', 
          duration: 0.7, 
          ease: "expo.out" 
        });
        // Inner image scales down to 1
        gsap.to(cursorImgTarget, { 
          scale: 1, 
          duration: 0.7, 
          ease: "expo.out" 
        });
        
        gsap.to(item, { opacity: 1, x: 20, duration: 0.4 });
      });

      item.addEventListener("mouseleave", () => {
        // Shutter close, blur on, container fades out
        gsap.to(cursorImgContainer, { 
          opacity: 0, 
          clipPath: 'inset(50% 0% 50% 0%)', 
          filter: 'blur(15px)', 
          duration: 0.5, 
          ease: "power2.inOut" 
        });
        // Inner image scales back up
        gsap.to(cursorImgTarget, { 
          scale: 1.4, 
          duration: 0.5, 
          ease: "power2.inOut" 
        });

        gsap.to(item, { opacity: 0.5, x: 0, duration: 0.4 });
      });
    });
  }

  // ── WHY ASPIRA (Creative Symmetrical) ───────────── //
  const whyCreativeHeading = document.querySelector('.why-creative-heading');
  if (whyCreativeHeading) {
    splitReveal(whyCreativeHeading, '.why-aspira-creative', 'top 75%');
  }

  gsap.from('.why-creative-col--left .why-point', {
    scrollTrigger: {
      trigger: '.why-creative-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    x: -50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'expo.out'
  });

  gsap.from('.why-creative-center', {
    scrollTrigger: {
      trigger: '.why-creative-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: 'expo.out'
  });

  gsap.from('.why-creative-col--right .why-point', {
    scrollTrigger: {
      trigger: '.why-creative-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    x: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'expo.out'
  });

  // ── PROCESS FACADE GRID ──────────────────────────── //
  const processFacadeHeading = document.querySelector('.process-facade__heading');
  if (processFacadeHeading) {
    splitReveal(processFacadeHeading, '.process-facade', 'top 75%');
  }

  gsap.from('.facade-panel', {
    scrollTrigger: {
      trigger: '.facade-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: 'expo.out'
  });

  // ── CTA MAGNETIC ─────────────────────────────────── //
  const ctaHeading = document.querySelector('.cta-magnetic__heading');
  if (ctaHeading) {
    splitReveal(ctaHeading, '.cta-magnetic', 'top 75%');
  }
}

// ── SPLIT TEXT REVEAL HELPER ──────────────────────── //
function splitReveal(el, triggerSel, startPos) {
  if (!el) return;

  const getTrigger = () => triggerSel ? document.querySelector(triggerSel) || el : el;

  if (typeof SplitText === 'undefined') {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: getTrigger(),
        start: startPos || 'top 80%',
        toggleActions: 'play none none none'
      }
    });
    return;
  }

  try {
    const split = new SplitText(el, { type: 'lines', linesClass: 'line-wrapper' });
    split.lines.forEach(line => {
      const inner = document.createElement('span');
      inner.className = 'line-inner';
      inner.innerHTML = line.innerHTML;
      line.innerHTML = '';
      line.style.overflow = 'hidden';
      line.style.padding = '0.15em 0';
      line.style.margin = '-0.15em 0';
      line.appendChild(inner);
    });

    gsap.from(el.querySelectorAll('.line-inner'), {
      y: '110%',
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: getTrigger(),
        start: startPos || 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  } catch(e) {
    // Fallback if SplitText throws error
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: getTrigger(),
        start: startPos || 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }
}
