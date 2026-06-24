/* =====================================================
   ASPIRA — PROJECTS PAGE JS
   Filter System + Masonry Animation
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initProjectFilter();
  initProjectAnimations();
});

function initProjectFilter() {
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
}

function initProjectAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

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
}
