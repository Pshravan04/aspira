if (window.loaderDone) {
  initProjectsAnimations();
} else {
  window.addEventListener('loaderDone', initProjectsAnimations);
}
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (!document.querySelector('.loader')) initProjectsAnimations();
}

function initProjectsAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── HERO ENTRANCE ───────────────────────────────── //
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  const archPaths = document.querySelectorAll('.projects-hero__arch-svg path, .projects-hero__arch-svg line, .projects-hero__arch-svg rect, .projects-hero__arch-svg circle');
  archPaths.forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 500;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len
    });
  });

  heroTl
    .to('.projects-hero__arch-svg path, .projects-hero__arch-svg line, .projects-hero__arch-svg rect', {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.1,
      ease: 'power2.inOut'
    }, 0)
    .to('.projects-hero__arch-svg circle', {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: 'power2.inOut'
    }, 0.3)
    .to('.projects-hero__title .line-inner', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.12,
    }, 0.6)
    .to('.projects-hero__sub', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.2)
    .to('.projects-hero__accent-line', {
      scaleX: 1,
      duration: 1.2,
    }, 0.8)
    .to('.projects-hero__scroll', {
      opacity: 1,
      duration: 0.8,
    }, 1.6)
    .to('.projects-hero__metrics', {
      opacity: 1,
      duration: 0.9,
    }, 1.5);

  // ── SPLIT REVEAL ─────────────────────────────────- //
  splitReveal(document.querySelector('.proj-featured__heading'), '.proj-featured', 'top 75%');
  splitReveal(document.querySelector('.proj-grid-heading'), '.proj-grid-section', 'top 75%');
  splitReveal(document.querySelector('.proj-upcoming__heading'), '.proj-upcoming', 'top 75%');
  splitReveal(document.querySelector('.testimonials-heading'), '.testimonials-section', 'top 75%');

  // ── FEATURED STICKY REVEAL ─────────────────────── //
  gsap.from('.proj-feat-img', {
    opacity: 0,
    y: 60,
    duration: 1.2,
    stagger: 0.25,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.proj-featured__right',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });

  // ── PROJECT GRID ITEMS ─────────────────────────── //
  gsap.from('.proj-item', {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: { each: 0.08, from: 'start' },
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── MARQUEE ─────────────────────────────────────── //
  gsap.to('.projects-marquee__track', {
    xPercent: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.projects-marquee',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // ── CONCEPT CARDS ───────────────────────────────── //
  gsap.from('.concept-card', {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.concepts-grid',
      start: 'top 82%',
      toggleActions: 'play none none none'
    }
  });

  // ── TESTIMONIAL CARDS ──────────────────────────── //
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

// ── FILTER SYSTEM ─────────────────────────────────- //
document.addEventListener('DOMContentLoaded', () => {
  const btns  = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.proj-item');
  if (!btns.length || !items.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      items.forEach((item, i) => {
        const cat   = item.dataset.cat || 'all';
        const show  = (filter === 'all' || cat === filter);

        if (show) {
          gsap.to(item, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: i * 0.04,
            ease: 'expo.out',
            display: 'block'
          });
        } else {
          gsap.to(item, {
            opacity: 0,
            scale: 0.95,
            duration: 0.4,
            ease: 'expo.in',
            onComplete: () => { item.style.display = 'none'; }
          });
        }
      });
    });
  });
});
