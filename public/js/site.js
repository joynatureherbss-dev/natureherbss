(function () {
  function scrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
  }

  function reveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
  }

  function tiltCards() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  async function leadForm() {
    const form = document.getElementById('lead-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const success = document.getElementById('lead-success');
      const error = document.getElementById('lead-error');
      success.classList.add('d-none');
      error.classList.add('d-none');

      const payload = {
        sessionId: window.NHTracker ? window.NHTracker.sessionId() : 'anon',
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim() || null,
        product: form.dataset.product,
        message: form.message.value.trim() || null,
      };

      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to submit');
        success.classList.remove('d-none');
        form.reset();
      } catch (err) {
        error.textContent = err.message || 'Something went wrong';
        error.classList.remove('d-none');
      }
    });
  }

  function mobileNav() {
    const nav = document.getElementById('mainNav');
    if (!nav || !window.bootstrap) return;
    const collapse = bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && nav.classList.contains('show')) {
          collapse.hide();
        }
      });
    });
  }

  function imageZoom() {
    let overlay = document.getElementById('image-zoom-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'image-zoom-overlay';
      overlay.className = 'image-zoom-overlay';
      overlay.innerHTML = '<button type="button" class="image-zoom-close" aria-label="Close zoom">×</button><img alt="">';
      document.body.appendChild(overlay);
    }
    const img = overlay.querySelector('img');
    const closeBtn = overlay.querySelector('.image-zoom-close');

    function close() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
    function open(src, alt) {
      img.src = src;
      img.alt = alt || '';
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    document.querySelectorAll('[data-zoom-image]').forEach((btn) => {
      btn.addEventListener('click', () => open(btn.dataset.zoomImage, btn.dataset.zoomAlt));
    });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  function heroSlider() {
    const root = document.querySelector('[data-hero-slider]');
    if (!root) return;

    const slides = Array.from(root.querySelectorAll('.hero-slide'));
    const dots = Array.from(root.querySelectorAll('.hero-dot'));
    if (slides.length < 2) return;

    let index = slides.findIndex((s) => s.classList.contains('is-active'));
    if (index < 0) index = 0;
    const intervalMs = parseInt(root.dataset.interval || '3500', 10);
    let timer;

    function goTo(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    function start() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), intervalMs);
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.slideTo || '0', 10));
        start();
      });
    });

    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', start);
    start();
  }

  document.addEventListener('DOMContentLoaded', () => {
    scrollProgress();
    window.addEventListener('scroll', scrollProgress, { passive: true });
    reveal();
    tiltCards();
    leadForm();
    mobileNav();
    imageZoom();
    heroSlider();
  });
})();
