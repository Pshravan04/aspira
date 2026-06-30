if (window.loaderDone) {
  initContactAnimations();
} else {
  window.addEventListener('loaderDone', initContactAnimations);
}
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (!document.querySelector('.loader')) initContactAnimations();
}

function initContactAnimations() {
  if (typeof gsap === 'undefined') return;

  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── HERO ENTRANCE ───────────────────────────────── //
  const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  const archPaths = document.querySelectorAll('.contact-hero__arch-svg path, .contact-hero__arch-svg line, .contact-hero__arch-svg rect, .contact-hero__arch-svg circle');
  archPaths.forEach(path => {
    const len = path.getTotalLength ? path.getTotalLength() : 500;
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: len
    });
  });

  heroTl
    .to('.contact-hero__arch-svg path, .contact-hero__arch-svg line, .contact-hero__arch-svg rect', {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.1,
      ease: 'power2.inOut'
    }, 0)
    .to('.contact-hero__arch-svg circle', {
      strokeDashoffset: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: 'power2.inOut'
    }, 0.3)
    .to('.contact-hero__title .line-inner', {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.12,
    }, 0.6)
    .to('.contact-hero__sub', {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, 1.2)
    .to('.contact-hero__accent-line', {
      scaleX: 1,
      duration: 1.2,
    }, 0.8)
    .to('.contact-hero__scroll', {
      opacity: 1,
      duration: 0.8,
    }, 1.6)
    .to('.contact-hero__metrics', {
      opacity: 1,
      duration: 0.9,
    }, 1.5);

  // ── SPLIT REVEAL ─────────────────────────────────- //
  splitRevealContact(document.querySelector('.contact-info__heading'), '.contact-main', 'top 75%');
  splitRevealContact(document.querySelector('.contact-offices__heading'), '.office-location', 'top 75%');
  splitRevealContact(document.querySelector('.contact-process__heading'), '.contact-process', 'top 75%');
  splitRevealContact(document.querySelector('.contact-faqs__heading'), '.faqs', 'top 75%');

  // ── CONTACT DETAILS ─────────────────────────────── //
  gsap.from('.contact-detail', {
    opacity: 0,
    x: -20,
    duration: 0.8,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.contact-details',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // ── FORM WRAP ───────────────────────────────────── //
  gsap.from('.contact-form-wrap', {
    opacity: 0,
    x: 30,
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.contact-form-wrap',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── OFFICE CARDS ────────────────────────────────── //
  gsap.from('.office-card', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.office-location',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── MARQUEE ─────────────────────────────────────── //
  gsap.to('.contact-marquee__track', {
    xPercent: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: '.contact-marquee',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.5
    }
  });

  // ── CONSULTATION STEPS ──────────────────────────── //
  gsap.from('.consult-step', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.consultation-steps',
      start: 'top 82%',
      toggleActions: 'play none none none'
    }
  });

  // ── FAQ ITEMS ───────────────────────────────────── //
  gsap.from('.faq-item', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.08,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.faqs',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  // ── FAQ TOGGLE ──────────────────────────────────── //
  document.querySelectorAll('.faq-item__q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
      });

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

function splitRevealContact(el, triggerSel, startPos) {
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

// ── FORM SUBMIT ─────────────────────────────────── //
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.querySelector('.btn__text').textContent = 'Message Sent ✓';
  btn.style.background = '#1a5c2e';
  btn.style.borderColor = '#1a5c2e';
  btn.disabled = true;
});
