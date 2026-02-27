// ============================================================
//  LANGUAGE SYSTEM
//  Default: English (en). Toggle switches to Hindi (hi).
// ============================================================
let currentLang = 'en';

function toggleLanguage() {
  currentLang = (currentLang === 'en') ? 'hi' : 'en';
  applyLanguage(currentLang);

  const btn = document.getElementById('langLabel');
  btn.textContent = currentLang === 'en' ? 'हिंदी' : 'English';

  // Update html lang attribute for accessibility
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'hi';
}

function applyLanguage(lang) {
  // All elements that have data-en and data-hi attributes
  const translatableElements = document.querySelectorAll('[data-en][data-hi]');

  translatableElements.forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text !== null) {
      // Use innerHTML so bold/italic tags inside translations work
      el.innerHTML = text;
    }
  });
}


// ============================================================
//  PRELOADER
// ============================================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hide'), 800);
});


// ============================================================
//  SCROLL-IN ANIMATIONS (IntersectionObserver)
// ============================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el, i) => {
  el.dataset.delay = (i % 4) * 100;
  observer.observe(el);
});


// ============================================================
//  NAVBAR: scroll shadow + active link highlighting
// ============================================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 30px rgba(45,122,58,0.2)'
    : '0 2px 20px rgba(45,122,58,0.1)';
});

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + section.id) link.classList.add('active');
      });
    }
  });
});


// ============================================================
//  DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  // Apply default language (English) on load
  applyLanguage('en');

  // ----------------------------------------------------------
  //  CAROUSEL: thumbnail sync
  // ----------------------------------------------------------
  const mainCarousel = document.getElementById('mainCarousel');
  const thumbItems   = document.querySelectorAll('.thumb-item');

  if (mainCarousel) {
    // Click thumbnail → jump to slide
    thumbItems.forEach((thumb, index) => {
      thumb.addEventListener('click', () => {
        bootstrap.Carousel.getOrCreateInstance(mainCarousel).to(index);
        thumbItems.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    // Carousel slides → sync thumbnail highlight
    mainCarousel.addEventListener('slid.bs.carousel', (e) => {
      thumbItems.forEach(t => t.classList.remove('active'));
      if (thumbItems[e.to]) {
        thumbItems[e.to].classList.add('active');
        thumbItems[e.to].scrollIntoView({ behavior:'smooth', block:'nearest', inline:'center' });
      }
    });

    if (thumbItems[0]) thumbItems[0].classList.add('active');
  }

  // ----------------------------------------------------------
  //  COUNTER ANIMATION (hero stats)
  // ----------------------------------------------------------
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number[data-count]').forEach(el => countObserver.observe(el));

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count);
    const suffix   = el.dataset.suffix || '';
    const duration = 2000;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer    = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current) + suffix;
    }, 16);
  }

  // ----------------------------------------------------------
  //  SMOOTH SCROLL for anchor links
  // ----------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      window.scrollTo({ top: target.offsetTop - navHeight - 10, behavior:'smooth' });
      // Close mobile menu if open
      const collapse = document.querySelector('.navbar-collapse');
      if (collapse && collapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });

  // ----------------------------------------------------------
  //  PRODUCT CARD subtle tilt on hover
  // ----------------------------------------------------------
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const tiltX = ((e.clientY - rect.top  - rect.height / 2) / rect.height) *  5;
      const tiltY = ((e.clientX - rect.left - rect.width  / 2) / rect.width ) * -5;
      card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      card.style.transition = 'none';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = 'translateY(0) rotateX(0) rotateY(0)';
      card.style.transition = 'all 0.4s ease';
    });
  });

});
