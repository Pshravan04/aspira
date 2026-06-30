if (window.loaderDone) {
  initServicesAnimations();
} else {
  window.addEventListener('loaderDone', initServicesAnimations);
}
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (!document.querySelector('.loader')) initServicesAnimations();
}

function initServicesAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── HERO ENTRANCE ───────────────────────────────── //
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  const archPaths = document.querySelectorAll('.services-hero__arch-svg path, .services-hero__arch-svg line, .services-hero__arch-svg rect, .services-hero__arch-svg circle');
  archPaths.forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 500;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len
    });
  });

  heroTl
    .to('.services-hero__arch-svg path, .services-hero__arch-svg line, .services-hero__arch-svg rect', {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.1,
      ease: 'power2.inOut'
    }, 0)
    .to('.services-hero__arch-svg circle', {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: 'power2.inOut'
    }, 0.3)
    .to('.services-hero__title .line-inner', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.12,
    }, 0.6)
    .to('.services-hero__sub', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.2)
    .to('.services-hero__accent-line', {
      scaleX: 1,
      duration: 1.2,
    }, 0.8)
    .to('.services-hero__scroll', {
      opacity: 1,
      duration: 0.8,
    }, 1.6)
    .to('.services-hero__metrics', {
      opacity: 1,
      duration: 0.9,
    }, 1.5);

  // ── SPLIT REVEAL SECTIONS ────────────────────────── //
  splitRevealServices(document.querySelector('.services-intro__heading'), '.services-intro', 'top 75%');
  splitRevealServices(document.querySelector('.services-why__heading'), '.services-why', 'top 75%');

  // ── SERVICE CARDS STAGGER ────────────────────────── //
  gsap.from('.srv-card', {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.srv-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── MARQUEE SCRUB ────────────────────────────────── //
  gsap.to('.services-marquee__track', {
    xPercent: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.services-marquee',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // ── WHY FEATURES STAGGER ─────────────────────────── //
  gsap.from('.services-why__features .srv-feature', {
    opacity: 0,
    x: -20,
    duration: 0.8,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.services-why__features',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });
}

function splitRevealServices(el, triggerSel, startPos) {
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
