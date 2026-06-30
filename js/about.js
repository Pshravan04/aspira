if (window.loaderDone) {
  initAboutAnimations();
} else {
  window.addEventListener('loaderDone', initAboutAnimations);
}
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (!document.querySelector('.loader')) initAboutAnimations();
}

function initAboutAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── HERO ENTRANCE ───────────────────────────────── //
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  const archPaths = document.querySelectorAll('.about-hero__arch-svg path, .about-hero__arch-svg line, .about-hero__arch-svg rect, .about-hero__arch-svg circle');
  archPaths.forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 500;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len
    });
  });

  heroTl
    .to('.about-hero__arch-svg path, .about-hero__arch-svg line, .about-hero__arch-svg rect', {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.1,
      ease: 'power2.inOut'
    }, 0)
    .to('.about-hero__arch-svg circle', {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: 'power2.inOut'
    }, 0.3)
    .to('.about-hero__title .line-inner', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.12,
    }, 0.6)
    .to('.about-hero__sub', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.2)
    .to('.about-hero__accent-line', {
      scaleX: 1,
      duration: 1.2,
    }, 0.8)
    .to('.about-hero__scroll', {
      opacity: 1,
      duration: 0.8,
    }, 1.6)
    .to('.about-hero__metrics', {
      opacity: 1,
      duration: 0.9,
    }, 1.5);

  // ── SPLIT REVEAL SECTIONS ────────────────────────── //
  splitReveal(document.querySelector('.brand-story__heading'), '.brand-story', 'top 75%');
  splitReveal(document.querySelector('.vision-mission__heading'), '.vision-mission', 'top 75%');
  splitReveal(document.querySelector('.journey__heading'), '.journey', 'top 75%');
  splitReveal(document.querySelector('.testimonials-section h2'), '.testimonials-section', 'top 75%');
  splitReveal(document.querySelector('.why-about__heading'), '.why-about', 'top 75%');

  // ── BRAND STORY — STICKY SCROLL REVEAL ──────────── //
  gsap.from('.brand-story__content > p', {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.brand-story__content',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.brand-story__quote', {
    opacity: 0,
    x: -30,
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.brand-story__quote',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // Brand story image mask cards
  gsap.from('.brand-mask-card', {
    opacity: 0,
    y: 60,
    duration: 1.2,
    stagger: 0.25,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.brand-story__right',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // ── VISION & MISSION CARDS ───────────────────────── //
  gsap.from('.vm-card', {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.2,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.vision-mission__grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.vm-card__icon svg', {
    rotation: -15,
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.vision-mission__grid',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // ── TIMELINE IMAGE CROSSFADE ─────────────────────── //
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    const bg = item.querySelector('.timeline-bg');
    if (!bg) return;
    gsap.fromTo(bg,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ── WHY ABOUT FEATURES ──────────────────────────── //
  gsap.from('.why-about__features .why-feature', {
    opacity: 0,
    x: -20,
    duration: 0.8,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.why-about__features',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // ── PARTNERS MARQUEE ────────────────────────────── //
  gsap.to('.partners-marquee__track', {
    xPercent: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.partners-marquee',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // ── TESTIMONIAL CARDS ───────────────────────────── //
  gsap.from('.testimonial-card', {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.testimonials-grid',
      start: 'top 82%',
      toggleActions: 'play none none none'
    }
  });
}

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
