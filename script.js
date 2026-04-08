/* =============================================
   MANGALAM HDPE PIPES — script.js
   ============================================= */

/* =============================================
   1. STICKY HEADER
   ============================================= */
(function initStickyHeader() {
  const stickyHeader = document.getElementById('sticky-header');
  const mainNav = document.getElementById('main-nav');

  if (!stickyHeader || !mainNav) return;

  function onScroll() {
    const navBottom = mainNav.getBoundingClientRect().bottom;
    if (navBottom < 0) {
      stickyHeader.classList.add('visible');
      stickyHeader.setAttribute('aria-hidden', 'false');
    } else {
      stickyHeader.classList.remove('visible');
      stickyHeader.setAttribute('aria-hidden', 'true');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* =============================================
   2. MOBILE HAMBURGER MENU
   ============================================= */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
})();

/* =============================================
   3. IMAGE CAROUSEL WITH ZOOM
   ============================================= */
(function initCarousel() {
  const images = [
    '/assets/heroimage.png',
    '/assets/heroimage.png',
    '/assets/heroimage.png',
    '/assets/heroimage.png',
    '/assets/heroimage.png',
    '/assets/heroimage.png',
  ];

  let currentIndex = 0;

  const mainImg     = document.getElementById('main-img');
  const carouselMain = document.getElementById('carousel-main');
  const heroCarousel = document.getElementById('hero-carousel');
  const zoomOverlay = document.getElementById('zoom-overlay');
  const zoomCanvas  = document.getElementById('zoom-canvas');
  const prevBtn     = document.getElementById('prev-btn');
  const nextBtn     = document.getElementById('next-btn');
  const thumbs      = document.querySelectorAll('.thumb');

  if (!mainImg || !carouselMain || !heroCarousel) return;

  images.forEach(src => { const img = new Image(); img.src = src; });

  function goTo(index) {
    currentIndex = (index + images.length) % images.length;
    mainImg.style.opacity = '0.5';
    setTimeout(() => {
      mainImg.src = images[currentIndex];
      mainImg.style.opacity = '1';
    }, 150);
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => goTo(parseInt(thumb.dataset.index, 10)));
  });

  const LENS_SIZE = 100;

  function drawZoom(mouseX, mouseY, rect) {
    if (!zoomCanvas || !zoomOverlay) return;

    const ctx = zoomCanvas.getContext('2d');
    const outW = zoomOverlay.offsetWidth || 320;
    const outH = zoomOverlay.offsetHeight || 320;

    if (zoomCanvas.width !== outW) zoomCanvas.width = outW;
    if (zoomCanvas.height !== outH) zoomCanvas.height = outH;

    const scaleX = mainImg.naturalWidth / rect.width;
    const scaleY = mainImg.naturalHeight / rect.height;
    const lensX = (mouseX - rect.left) * scaleX;
    const lensY = (mouseY - rect.top) * scaleY;

    const halfW = (LENS_SIZE / 2) * scaleX;
    const halfH = (LENS_SIZE / 2) * scaleY;

    ctx.clearRect(0, 0, outW, outH);
    ctx.drawImage(
      mainImg,
      lensX - halfW, lensY - halfH,
      halfW * 2, halfH * 2,
      0, 0,
      outW, outH
    );
  }

  function moveLensBox(mouseX, mouseY, rect) {
    const x = mouseX - rect.left - LENS_SIZE / 2;
    const y = mouseY - rect.top - LENS_SIZE / 2;
    const clampedX = Math.max(0, Math.min(x, rect.width - LENS_SIZE));
    const clampedY = Math.max(0, Math.min(y, rect.height - LENS_SIZE));
    carouselMain.style.setProperty('--lens-x', clampedX + 'px');
    carouselMain.style.setProperty('--lens-y', clampedY + 'px');
  }

  carouselMain.addEventListener('mousemove', (e) => {
    if (!mainImg.complete || !mainImg.naturalWidth) return;
    const rect = carouselMain.getBoundingClientRect();
    drawZoom(e.clientX, e.clientY, rect);
    moveLensBox(e.clientX, e.clientY, rect);
    heroCarousel.classList.add('zooming');
    carouselMain.classList.add('zooming');
  });

  carouselMain.addEventListener('mouseleave', () => {
    heroCarousel.classList.remove('zooming');
    carouselMain.classList.remove('zooming');
  });
})();

/* =============================================
   4. FAQ ACCORDION
   ============================================= */
(function initFAQ() {
  const items = document.querySelectorAll('.faq-item');

  function closeAll() {
    items.forEach(other => {
      const otherBtn = other.querySelector('.faq-q');
      const otherAnswer = other.querySelector('.faq-a');
      if (!otherBtn || !otherAnswer) return;
      otherBtn.setAttribute('aria-expanded', 'false');
      otherAnswer.classList.remove('open');
    });
  }

  items.forEach(item => {
    const btn = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAll();
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  const initiallyOpen = document.querySelector('.faq-q[aria-expanded="true"]');
  if (initiallyOpen) {
    const initialAnswer = initiallyOpen.parentElement.querySelector('.faq-a');
    closeAll();
    initiallyOpen.setAttribute('aria-expanded', 'true');
    if (initialAnswer) initialAnswer.classList.add('open');
  }
})();

/* =============================================
   5. MANUFACTURING PROCESS TABS
   ============================================= */
(function initProcessTabs() {
  const tabs  = document.querySelectorAll('.process-tab');
  const panes = document.querySelectorAll('.process-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.tab, 10);
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.querySelector(`.process-pane[data-pane="${idx}"]`);
      if (target) target.classList.add('active');
    });
  });
})();

/* =============================================
   6. APPLICATIONS CAROUSEL
   ============================================= */
(function initApplicationsCarousel() {
  const track = document.getElementById('apps-grid');
  const prevBtn = document.querySelector('.apps-nav-btn[data-apps-dir="prev"]');
  const nextBtn = document.querySelector('.apps-nav-btn[data-apps-dir="next"]');

  if (!track || !prevBtn || !nextBtn) return;

  function getStep() {
    const firstCard = track.querySelector('.app-card');
    if (!firstCard) return track.clientWidth * 0.8;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '0');
    return firstCard.getBoundingClientRect().width + gap;
  }

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  });
})();

/* =============================================
   7. MODALS
   ============================================= */
window.openModal = function(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const focusable = modal.querySelector('input, button:not(.modal-close), select, textarea');
  if (focusable) setTimeout(() => focusable.focus(), 60);
};

window.closeModal = function(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
};

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) window.closeModal(backdrop.id);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => window.closeModal(m.id));
  }
});

/* =============================================
   8. BROCHURE MODAL
   ============================================= */
(function initBrochureModal() {
  const emailInput = document.getElementById('brochure-email');
  const submitBtn  = document.getElementById('brochure-submit');

  if (!emailInput || !submitBtn) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  emailInput.addEventListener('input', () => {
    const valid = emailRe.test(emailInput.value.trim());
    submitBtn.disabled = !valid;
    submitBtn.classList.toggle('btn-disabled', !valid);
  });

  submitBtn.addEventListener('click', () => {
    if (submitBtn.disabled) return;
    submitBtn.textContent = '✓ Sent! Check your inbox.';
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-disabled');
    setTimeout(() => window.closeModal('modal-brochure'), 1800);
  });
})();
