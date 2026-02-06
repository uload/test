// ============================================
// Google Stitch — Design with AI
// Landing Page Scripts
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // --- Scroll-based animations (IntersectionObserver) ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger child animations
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-up elements with stagger
  document.querySelectorAll('.fade-up').forEach((el, i) => {
    el.dataset.delay = Math.min(i * 80, 400);
    fadeObserver.observe(el);
  });

  // --- Navigation scroll effect ---
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // --- Mobile menu toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('active');
      mobileMenuBtn.classList.toggle('active', isOpen);
      // Animate hamburger to X
      const spans = mobileMenuBtn.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // --- Prompt input interactions ---
  const promptInput = document.getElementById('promptInput');
  const promptSubmit = document.getElementById('promptSubmit');
  const suggestionChips = document.querySelectorAll('.suggestion-chip');

  // Click suggestion chip to fill prompt
  suggestionChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt;
      if (promptInput && prompt) {
        promptInput.value = '';
        promptInput.focus();
        // Typing animation
        let i = 0;
        const typeInterval = setInterval(() => {
          if (i < prompt.length) {
            promptInput.value += prompt[i];
            i++;
          } else {
            clearInterval(typeInterval);
          }
        }, 25);
      }
      // Highlight active chip
      suggestionChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  // Submit prompt animation
  if (promptSubmit) {
    promptSubmit.addEventListener('click', () => {
      if (promptInput && promptInput.value.trim()) {
        // Simple pulse animation on submit
        promptSubmit.style.transform = 'scale(0.9)';
        setTimeout(() => {
          promptSubmit.style.transform = 'scale(1.05)';
          setTimeout(() => {
            promptSubmit.style.transform = '';
          }, 150);
        }, 100);

        // Show a brief generating state
        const originalHTML = promptSubmit.innerHTML;
        promptSubmit.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" class="spin-icon">
            <circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.5" stroke-dasharray="22" stroke-linecap="round">
              <animateTransform attributeName="transform" type="rotate" from="0 9 9" to="360 9 9" dur="0.8s" repeatCount="indefinite"/>
            </circle>
          </svg>
        `;
        promptSubmit.style.background = 'linear-gradient(135deg, #4285F4, #A142F4)';

        setTimeout(() => {
          promptSubmit.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M5 9l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          `;
          promptSubmit.style.background = '#34A853';

          setTimeout(() => {
            promptSubmit.innerHTML = originalHTML;
            promptSubmit.style.background = '';
            promptInput.value = '';
          }, 1500);
        }, 2000);
      }
    });

    // Enter key to submit
    if (promptInput) {
      promptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          promptSubmit.click();
        }
      });
    }
  }

  // --- Mode selector ---
  const modeBtns = document.querySelectorAll('.mode-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // nav height
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // --- Parallax effect for gradient orbs ---
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, i) => {
      const speed = 0.05 * (i + 1);
      orb.style.transform = `translate(${Math.sin(scrollY * 0.002 + i) * 20}px, ${scrollY * speed}px)`;
    });
  }, { passive: true });

  // --- Code window typing effect ---
  const codeWindow = document.querySelector('.code-window-body code');
  if (codeWindow) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          codeWindow.style.opacity = '1';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(codeWindow);
  }

  // --- Bar chart animation on scroll ---
  const chartBars = document.querySelectorAll('.ui-chart .bar');
  if (chartBars.length > 0) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          chartBars.forEach((bar, i) => {
            bar.style.animationDelay = `${i * 0.1}s`;
          });
          chartObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const chart = document.querySelector('.ui-chart');
    if (chart) chartObserver.observe(chart);
  }
});
