/* =====================================================
   ASPIRA — CORE JS
   Loader · Cursor · Nav · Lenis · GSAP Animations
   ===================================================== */

// ── PAGE LOADER ────────────────────────────────────── //
(function () {
  const loader  = document.querySelector('.loader');
  const countEl = document.querySelector('.loader__count');
  if (!loader) return;

  document.body.classList.add('loading');

  let count = 0;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 12) + 3;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      if (countEl) countEl.textContent = count + '%';
      setTimeout(hideLoader, 400);
      return;
    }
    if (countEl) countEl.textContent = count + '%';
  }, 60);

  function hideLoader() {
    document.body.classList.remove('loading');
    gsap.to(loader, {
      yPercent: -100,
      duration: 1.2,
      ease: 'expo.inOut',
      onComplete: () => {
        loader.style.display = 'none';
        window.loaderDone = true;
        window.dispatchEvent(new CustomEvent('loaderDone'));
      }
    });
  }
})();

// ── LENIS SMOOTH SCROLL ────────────────────────────── //
let lenis;
function initLenis() {
  if (typeof Lenis === 'undefined') return;
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothTouch: false,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
  }
}

// ── CUSTOM CURSOR ──────────────────────────────────── //
function initCursor() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) { document.body.style.cursor = 'auto'; return; }

  const cursor     = document.querySelector('.cursor');
  const cursorRing = document.querySelector('.cursor-ring');
  if (!cursor || !cursorRing) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('a, button, .proj-item, .gallery-item, .faq-item__q, .filter-btn, .vm-card, .testimonial-card');
    if (target) {
      cursor.classList.add('hovering');
      cursorRing.classList.add('hovering');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest('a, button, .proj-item, .gallery-item, .faq-item__q, .filter-btn, .vm-card, .testimonial-card');
    if (target) {
      cursor.classList.remove('hovering');
      cursorRing.classList.remove('hovering');
    }
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.btn--gold, .nav__cta')) {
      cursor.classList.add('on-cta');
      cursorRing.classList.add('on-cta');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.btn--gold, .nav__cta')) {
      cursor.classList.remove('on-cta');
      cursorRing.classList.remove('on-cta');
    }
  });
}

// ── NAVIGATION ─────────────────────────────────────── //
function initNav() {
  const nav     = document.querySelector('.nav');
  const toggle  = document.querySelector('.nav__toggle');
  const overlay = document.querySelector('.nav-overlay');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  if (toggle && overlay) {
    toggle.addEventListener('click', () => {
      const isOpen = overlay.classList.toggle('open');
      const bars   = toggle.querySelectorAll('span');
      if (isOpen) {
        gsap.to(bars[0], { rotate: 45,  y: 6,  duration: 0.4, ease: 'expo.out' });
        gsap.to(bars[1], { opacity: 0, scaleX: 0,             duration: 0.4, ease: 'expo.out' });
        gsap.to(bars[2], { rotate: -45, y: -6, duration: 0.4, ease: 'expo.out' });
        if (lenis) lenis.stop();
      } else {
        gsap.to(bars[0], { rotate: 0, y: 0, duration: 0.4, ease: 'expo.out' });
        gsap.to(bars[1], { opacity: 1, scaleX: 1, duration: 0.4, ease: 'expo.out' });
        gsap.to(bars[2], { rotate: 0, y: 0, duration: 0.4, ease: 'expo.out' });
        if (lenis) lenis.start();
      }
    });

    // Close overlay when a link is clicked
    overlay.querySelectorAll('.nav-overlay__link').forEach(link => {
      link.addEventListener('click', () => {
        overlay.classList.remove('open');
        gsap.to(toggle.querySelectorAll('span')[0], { rotate: 0, y: 0, duration: 0.4, ease: 'expo.out' });
        gsap.to(toggle.querySelectorAll('span')[1], { opacity: 1, scaleX: 1, duration: 0.4, ease: 'expo.out' });
        gsap.to(toggle.querySelectorAll('span')[2], { rotate: 0, y: 0, duration: 0.4, ease: 'expo.out' });
        if (lenis) lenis.start();
      });
    });
  }

  // Auto-highlight active page link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });
}

// ── GSAP SCROLL ANIMATIONS ─────────────────────────── //
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Use batch for performance
  ScrollTrigger.batch('.gsap-fade-up', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.12, overwrite: true }
    ),
    start: 'top 88%',
    once: true
  });

  ScrollTrigger.batch('.gsap-fade-in', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: 'power2.out', stagger: 0.1, overwrite: true }
    ),
    start: 'top 88%',
    once: true
  });

  ScrollTrigger.batch('.gsap-scale-in', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, scale: 0.92 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1, overwrite: true }
    ),
    start: 'top 85%',
    once: true
  });

  ScrollTrigger.batch('.gsap-slide-left', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, x: 60 },
      { opacity: 1, x: 0, duration: 1, ease: 'expo.out', stagger: 0.1, overwrite: true }
    ),
    start: 'top 85%',
    once: true
  });

  ScrollTrigger.batch('.gsap-slide-right', {
    onEnter: batch => gsap.fromTo(batch,
      { opacity: 0, x: -60 },
      { opacity: 1, x: 0, duration: 1, ease: 'expo.out', stagger: 0.1, overwrite: true }
    ),
    start: 'top 85%',
    once: true
  });

  // Section labels — slide in from left
  gsap.utils.toArray('.section-label').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      }
    );
  });

  // Staggered children
  gsap.utils.toArray('.gsap-stagger-children').forEach(parent => {
    const children = parent.querySelectorAll(':scope > *');
    gsap.fromTo(children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: parent, start: 'top 85%', once: true }
      }
    );
  });

  // Animated counters
  gsap.utils.toArray('.counter-anim').forEach(el => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2.5,
          ease: 'power3.out',
          onUpdate: function () {
            const v = Math.round(this.targets()[0].val);
            el.textContent = v.toLocaleString() + suffix;
          }
        });
      }
    });
  });

  // Image parallax
  gsap.utils.toArray('[data-parallax]').forEach(el => {
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    gsap.to(el, {
      yPercent: -25 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top bottom', end: 'bottom top',
        scrub: true
      }
    });
  });

  // Timeline spine fill
  const spine = document.querySelector('.journey__spine');
  if (spine) {
    gsap.fromTo(spine,
      { scaleY: 0, transformOrigin: 'top' },
      {
        scaleY: 1, duration: 1,
        scrollTrigger: { trigger: '.journey__line-wrap', start: 'top 70%', end: 'bottom 70%', scrub: 1 }
      }
    );
  }

  // Timeline items
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'expo.out',
        scrollTrigger: { trigger: item, start: 'top 85%', once: true }
      }
    );
  });

  // VM cards stagger
  const vmGrid = document.querySelector('.vision-mission__grid');
  if (vmGrid) {
    gsap.fromTo(vmGrid.querySelectorAll('.vm-card'),
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.15,
        scrollTrigger: { trigger: vmGrid, start: 'top 82%', once: true }
      }
    );
  }

  // Stats bar items stagger
  gsap.utils.toArray('.stats-bar').forEach(bar => {
    gsap.fromTo(bar.querySelectorAll('.stat-item'),
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: bar, start: 'top 85%', once: true }
      }
    );
  });

  // Testimonial cards
  gsap.utils.toArray('.testimonials-grid').forEach(grid => {
    gsap.fromTo(grid.querySelectorAll('.testimonial-card'),
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.2,
        scrollTrigger: { trigger: grid, start: 'top 82%', once: true }
      }
    );
  });

  // Why-feature rows
  gsap.utils.toArray('.why-aspira__features').forEach(block => {
    gsap.fromTo(block.querySelectorAll('.why-feature'),
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: block, start: 'top 85%', once: true }
      }
    );
  });

  // Consult steps stagger
  gsap.utils.toArray('.consultation-steps').forEach(steps => {
    gsap.fromTo(steps.querySelectorAll('.consult-step'),
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.7, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: steps, start: 'top 85%', once: true }
      }
    );
  });

  // Contact details
  const cDetails = document.querySelectorAll('.contact-detail');
  if (cDetails.length) {
    gsap.fromTo(cDetails,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.7, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: '.contact-details', start: 'top 85%', once: true }
      }
    );
  }

  // Gallery masonry items
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length) {
    gsap.fromTo(galleryItems,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1, duration: 1, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: '.gallery-masonry', start: 'top 82%', once: true }
      }
    );
  }
}

// ── MARQUEE DUPLICATOR ─────────────────────────────── //
function initMarquees() {
  document.querySelectorAll('.marquee-track').forEach(track => {
    track.innerHTML += track.innerHTML;
  });
}

// ── FAQ ACCORDION ──────────────────────────────────── //
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-item__q');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

// ── PROJECT FILTER ─────────────────────────────────── //
function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.proj-item');
  if (!btns.length || !items.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        gsap.to(item, {
          opacity:  match ? 1 : 0.15,
          scale:    match ? 1 : 0.96,
          duration: 0.5,
          ease:     'power2.out'
        });
      });
    });
  });
}

// ── HORIZONTAL DRAG SCROLL ─────────────────────────── //
function initDragScroll() {
  document.querySelectorAll('.projects-scroll__track').forEach(track => {
    let isDown = false, startX, scrollLeft;

    track.addEventListener('mousedown', e => {
      if (window.innerWidth > 1024) return;
      isDown    = true;
      track.style.cursor = 'grabbing';
      track.style.scrollSnapType = 'none'; // Temporarily disable snapping during drag for smoothness
      startX    = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { 
      if (window.innerWidth > 1024) return; 
      isDown = false; 
      track.style.cursor = 'grab';
      track.style.scrollSnapType = 'x mandatory'; // Restore snapping
    });
    track.addEventListener('mouseup',    () => { 
      if (window.innerWidth > 1024) return; 
      isDown = false; 
      track.style.cursor = 'grab';
      track.style.scrollSnapType = 'x mandatory'; // Restore snapping
    });
    track.addEventListener('mousemove',  e => {
      if (window.innerWidth > 1024) return;
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 2;
    });
  });
}

// ── MAGNETIC EFFECT ────────────────────────────────── //
function initMagnetic() {
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - rect.left - rect.width  / 2) * 0.3,
        y: (e.clientY - rect.top  - rect.height / 2) * 0.3,
        duration: 0.5, ease: 'power3.out'
      });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

// ── PROCESS BAR ────────────────────────────────────── //
function initProcess() {
  const fill  = document.querySelector('.process__line-fill');
  const steps = document.querySelectorAll('.process-step');
  if (!fill || !steps.length) return;

  ScrollTrigger.create({
    trigger: '.process__track',
    start: 'top 70%', end: 'bottom 70%',
    scrub: 1,
    onUpdate: self => {
      fill.style.width = (self.progress * 100) + '%';
      steps.forEach((step, i) => {
        step.classList.toggle('active', i / (steps.length - 1) <= self.progress + 0.1);
      });
    }
  });
}

// ── HERO SCROLL PARALLAX ───────────────────────────── //
function initHeroParallax() {
  const heroImg = document.querySelector('.page-hero__bg-img');
  if (!heroImg || typeof ScrollTrigger === 'undefined') return;
  gsap.to(heroImg, {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.page-hero',
      start: 'top top', end: 'bottom top',
      scrub: true
    }
  });
}

// ── POPUP MODAL ─────────────────────────────────────── //
function initPopup() {
  const trigger = document.getElementById('popup-trigger');
  const popup   = document.getElementById('consultation-popup');
  const overlay = document.getElementById('popup-overlay');
  const close   = document.getElementById('popup-close');
  if (!popup) return;

  function open()  { popup.classList.add('open'); if (lenis) lenis.stop(); }
  function closePopup() {
    popup.classList.remove('open');
    if (lenis) lenis.start();
  }

  if (trigger) trigger.addEventListener('click', open);
  if (close)   close.addEventListener('click', closePopup);
  if (overlay)  overlay.addEventListener('click', closePopup);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('open')) closePopup();
  });
}

// ── INIT ───────────────────────────────────────────── //
document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initCursor();
  initNav();
  initMarquees();
  initPopup();
  initFAQ();
  initFilter();
  initDragScroll();

  // Runs after loader (home page) or immediately (inner pages)
  function startAnimations() {
    if (typeof gsap !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      initScrollAnimations();
      initProcess();
      initMagnetic();
      initHeroParallax();
      ScrollTrigger.refresh();
    }
  }

  if (document.querySelector('.loader')) {
    window.addEventListener('loaderDone', startAnimations, { once: true });
  } else {
    // Inner pages — run after a tiny delay for DOM to settle
    setTimeout(startAnimations, 100);
  }
});
