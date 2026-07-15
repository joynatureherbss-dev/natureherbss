(function () {
  const KEY = 'nh_session';
  const queue = [];
  let timer = null;

  function sessionId() {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(KEY, id);
    }
    return id;
  }

  function flush() {
    if (!queue.length) return;
    const batch = queue.splice(0, queue.length);
    batch.forEach((payload) => {
      try {
        fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        });
      } catch (_) {}
    });
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(flush, 1200);
  }

  function track(type, extra = {}) {
    queue.push({
      sessionId: sessionId(),
      type,
      target: extra.target || null,
      value: extra.value || null,
      meta: extra.meta || null,
    });
    schedule();
  }

  function init() {
    const page = document.body.dataset.page || 'home';
    const productSlug = document.querySelector('[data-product-slug]')?.dataset.productSlug;
    const viewLabel = page === 'product' && productSlug ? 'product:' + productSlug : page;

    if (!sessionStorage.getItem('nh_sess_tracked')) {
      sessionStorage.setItem('nh_sess_tracked', '1');
      track('session_start', { target: viewLabel });
    }
    track('page_view', { target: viewLabel });

    const depths = [25, 50, 75, 90];
    const seen = new Set();
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.round((window.scrollY / max) * 100);
      depths.forEach((d) => {
        if (pct >= d && !seen.has(d)) {
          seen.add(d);
          track('scroll_depth', { target: viewLabel, value: String(d) });
        }
      });
    }, { passive: true });

    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-track="cta"]');
      if (!el) return;
      track('cta_click', { target: el.dataset.trackLabel || el.textContent.trim().slice(0, 80) });
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('data-track-section');
          if (!id || entry.target.dataset.tracked) return;
          entry.target.dataset.tracked = '1';
          track('section_enter', { target: id });
        });
      }, { threshold: 0.4 });
      document.querySelectorAll('[data-track-section]').forEach((el) => io.observe(el));
    }

    window.addEventListener('beforeunload', flush);
  }

  window.NHTracker = { track, sessionId, flush };
  document.addEventListener('DOMContentLoaded', init);
})();
