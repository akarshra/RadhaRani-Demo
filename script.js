/**
 * Radha Rani Patna - Luxury Landing Page Script
 * Elegant Vanilla JS interactions for a world-class fashion exhibition feel.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initSplitText();
  initCustomCursor();
  initMouseParallax();
  initMagneticButtons();
  initRippleEffect();
  initScrollAnimations();
  initScrollParallax();
  initStatsCounter();
  initHorizontalScrollRunway();
  initTestimonialTilt();
  initMobileMenu();
  initTickerStrip();
});

/* ==========================================================================
   Custom Trailing Cursor Engine
   ========================================================================== */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const ring = document.querySelector('.custom-cursor-circle');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  
  // Real mouse coordinates
  let currentX = mouseX;
  let currentY = mouseY;
  
  // Trailing ring coordinates (lagged with Lerp)
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    currentX = e.clientX;
    currentY = e.clientY;
  }, { passive: true });

  // Cursor scaling on interactive element hover
  const interactives = document.querySelectorAll('a, button, .btn-luxury, .collection-card, .gallery-item, .runway-card, .review-card, .menu-toggle');
  
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-interactive');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-interactive');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });

  // Animation Loop (Lerp implementation)
  const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

  function renderCursor() {
    // Move Dot instantly
    mouseX = currentX;
    mouseY = currentY;
    
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0)`;

    // Interpolate Ring with a smooth delay (0.12 coefficient)
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate3d(-50%, -50%, 0)`;

    requestAnimationFrame(renderCursor);
  }
  
  requestAnimationFrame(renderCursor);
}

/* ==========================================================================
   Hero Mouse Parallax & Floating Accent Depth
   ========================================================================== */
function initMouseParallax() {
  const hero = document.querySelector('.hero');
  const bgWrapper = document.querySelector('.hero-bg-wrapper');
  const accents = document.querySelectorAll('.gold-accent-floating');
  
  if (!hero || !bgWrapper) return;

  // Don't apply mouse parallax on mobile touch screens
  if (window.matchMedia('(hover: none)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const { width, height } = hero.getBoundingClientRect();
    const moveX = (e.clientX - width / 2) / (width / 2); // Range -1 to 1
    const moveY = (e.clientY - height / 2) / (height / 2); // Range -1 to 1

    // Move background slightly in opposite direction (depth effect)
    bgWrapper.style.transform = `translate(${moveX * -2.5}%, ${moveY * -2.5}%) scale(1.02)`;

    // Move gold bubble accents with different rates for parallax layered feel
    accents.forEach((accent, index) => {
      const factor = (index + 1) * 20; // Accents shift more noticeably
      accent.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
    });
  });
}

/* ==========================================================================
   Magnetic Interactive Buttons
   ========================================================================== */
function initMagneticButtons() {
  const wrappers = document.querySelectorAll('.btn-magnetic-wrapper');
  
  if (window.matchMedia('(hover: none)').matches) return;

  wrappers.forEach(wrapper => {
    const btn = wrapper.querySelector('.btn-luxury');
    if (!btn) return;

    wrapper.addEventListener('mousemove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Magnetic pull: translate wrapper slightly, translate internal button further
      wrapper.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    wrapper.addEventListener('mouseleave', () => {
      // Smooth snap back
      wrapper.style.transform = 'translate(0px, 0px)';
      wrapper.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      btn.style.transform = 'translate(0px, 0px)';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      
      setTimeout(() => {
        wrapper.style.transition = '';
        btn.style.transition = '';
      }, 500);
    });
  });
}

/* ==========================================================================
   Button Ripple Click Effect
   ========================================================================== */
function initRippleEffect() {
  const buttons = document.querySelectorAll('.btn-luxury');

  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      const size = Math.max(this.clientWidth, this.clientHeight);
      
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.position = 'absolute';
      circle.style.borderRadius = '50%';
      circle.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
      circle.style.pointerEvents = 'none';
      circle.style.transform = 'translate(-50%, -50%) scale(0)';
      circle.style.transition = 'transform 0.5s ease-out, opacity 0.5s ease-out';
      
      const rect = this.getBoundingClientRect();
      const left = e.clientX - rect.left;
      const top = e.clientY - rect.top;
      
      circle.style.left = `${left}px`;
      circle.style.top = `${top}px`;
      
      this.appendChild(circle);
      
      requestAnimationFrame(() => {
        circle.style.transform = 'translate(-50%, -50%) scale(2.5)';
        circle.style.opacity = '0';
      });
      
      setTimeout(() => {
        circle.remove();
      }, 600);
    });
  });
}

/* ==========================================================================
   Luxury Scroll Reveals (IntersectionObserver Fallback)
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-element, .mask-reveal');
  const navbar = document.querySelector('.navbar');

  // Shrink header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Calculate and apply transition-delay for staggered elements
  const staggers = document.querySelectorAll('.reveal-stagger');
  staggers.forEach(stagger => {
    const children = stagger.querySelectorAll('.reveal-element');
    children.forEach((child, idx) => {
      // Set staggered delays dynamically (120ms intervals)
      child.style.transitionDelay = `${idx * 0.12}s`;
    });
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters view
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after revealing to prevent repeated triggering
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Why Radha Rani Statistics Counter Animation
   ========================================================================== */
function initStatsCounter() {
  const statsSection = document.querySelector('.stats-section');
  const countElements = document.querySelectorAll('.count-trigger');
  
  if (!statsSection || countElements.length === 0) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        countElements.forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCount(el, target);
        });
      }
    });
  }, { threshold: 0.2 });

  observer.observe(statsSection);

  function animateCount(element, target) {
    let start = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    function updateCount(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing curve (easeOutQuart) for luxurious deceleration
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeProgress * target);
      
      // Add formatting back (like commas or K/+)
      if (target >= 20000) {
        element.innerText = (current / 1000).toFixed(0) + 'K+';
      } else if (target >= 1000) {
        element.innerText = current + '+';
      } else {
        element.innerText = current;
      }

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        // Double check target output
        if (target >= 20000) {
          element.innerText = (target / 1000).toFixed(0) + 'K+';
        } else if (target >= 1000) {
          element.innerText = target + '+';
        } else {
          element.innerText = target;
        }
      }
    }

    requestAnimationFrame(updateCount);
  }
}

/* ==========================================================================
   Horizontal Scroll Runway Experience (Sticky Scroll System)
   ========================================================================== */
function initHorizontalScrollRunway() {
  const runwaySection = document.querySelector('.runway-section');
  const stickyContainer = document.querySelector('.runway-sticky-container');
  const track = document.querySelector('.runway-track');
  
  if (!runwaySection || !stickyContainer || !track) return;

  let sectionTop = 0;
  let sectionHeight = 0;
  let maxTranslate = 0;

  // Setup vertical scroll spacing based on horizontal width (e.g. 3x scroll speed)
  const setSpacing = () => {
    if (window.innerWidth > 768) {
      const trackWidth = track.scrollWidth;
      // Set the scroll height proportional to the horizontal width to make it feel natural
      runwaySection.style.height = `${trackWidth + window.innerHeight * 0.5}px`;
      
      // Cache values to avoid layout thrashing on scroll
      sectionTop = getElementDocumentTop(runwaySection);
      sectionHeight = runwaySection.offsetHeight;
      maxTranslate = trackWidth - window.innerWidth;
    } else {
      runwaySection.style.height = 'auto';
      track.style.transform = 'none';
    }
  };

  // Horizontal scroll is only enabled on desktop
  const handleScroll = () => {
    if (window.innerWidth <= 768) return;

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    // Relative progress through the scroll container (0 to 1) using cached values
    const progress = (scrollY - sectionTop) / (sectionHeight - viewportHeight);
    const clampedProgress = Math.max(0, Math.min(1, progress));
    
    // Smooth translation using translate3d for GPU-acceleration
    track.style.transform = `translate3d(${-clampedProgress * maxTranslate}px, 0, 0)`;
  };

  // Initial calculation
  setSpacing();
  handleScroll();

  window.addEventListener('resize', () => {
    setSpacing();
    handleScroll();
  });
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ==========================================================================
   Testimonial Float & Subtle Gyroscope-like Card Tilt
   ========================================================================== */
function initTestimonialTilt() {
  const cards = document.querySelectorAll('.review-card');
  if (window.matchMedia('(hover: none)').matches) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element
      
      const xPercent = (x / rect.width - 0.5) * 2; // -1 to 1
      const yPercent = (y / rect.height - 0.5) * 2; // -1 to 1

      // Subtle 3D rotation: rotate relative to cursor positions
      const maxRotateX = 8;
      const maxRotateY = 8;
      
      card.style.transform = `perspective(1000px) rotateX(${-yPercent * maxRotateX}deg) rotateY(${xPercent * maxRotateY}deg) scale(1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      // Smooth reset
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}

/* ==========================================================================
   Responsive Mobile Navigation Overlay
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.nav-menu-overlay');
  const navbar = document.querySelector('.navbar');
  const overlayLinks = document.querySelectorAll('.nav-links-mobile a');

  if (!toggle || !overlay) return;

  const toggleMenu = () => {
    toggle.classList.toggle('active');
    overlay.classList.toggle('active');
    if (navbar) navbar.classList.toggle('menu-open');
    
    // Toggle body scroll locking when mobile menu is open
    if (overlay.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  toggle.addEventListener('click', toggleMenu);

  // Close menu when clicking overlay links
  overlayLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      overlay.classList.remove('active');
      if (navbar) navbar.classList.remove('menu-open');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   Editorial Cross Moveable Ticker Strip (Scroll & Mouse parallax)
   ========================================================================== */
function initTickerStrip() {
  const trackA = document.getElementById('tickerStripTrackA');
  const trackB = document.getElementById('tickerStripTrackB');
  if (!trackA || !trackB) return;

  let scrollOffsetA = 0;
  let scrollOffsetB = 0;
  let mouseOffsetA = 0;
  let mouseOffsetB = 0;

  // Track scroll position to slide the tickers in opposite directions
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Opposing scroll glide factors
    scrollOffsetA = scrollY * -0.22;
    scrollOffsetB = scrollY * 0.22;
    updatePosition();
  }, { passive: true });

  // Track mouse coordinates globally for smooth shearing motion
  document.addEventListener('mousemove', (e) => {
    const windowWidth = window.innerWidth;
    const percentage = (e.clientX / windowWidth - 0.5) * 2; // Range -1 to 1
    
    // Opposing mouse displacement offsets
    mouseOffsetA = percentage * 60;
    mouseOffsetB = percentage * -60;
    updatePosition();
  }, { passive: true });

  function updatePosition() {
    trackA.style.transform = `translate3d(${scrollOffsetA + mouseOffsetA}px, 0, 0)`;
    trackB.style.transform = `translate3d(${scrollOffsetB + mouseOffsetB}px, 0, 0)`;
  }
}

/* ==========================================================================
   Helper function to calculate element absolute document offset top
   ========================================================================== */
function getElementDocumentTop(element) {
  let top = 0;
  while (element) {
    top += element.offsetTop;
    element = element.offsetParent;
  }
  return top;
}

/* ==========================================================================
   Editorial Scroll Parallax Engine (GPU-Accelerated & Layout-Optimized)
   ========================================================================== */
function initScrollParallax() {
  const parallaxImages = document.querySelectorAll('.parallax-img');
  if (parallaxImages.length === 0) return;

  // Cache position metrics on load and resize to prevent scroll layout thrashing
  const cachePositions = () => {
    parallaxImages.forEach(img => {
      const container = img.parentElement;
      if (!container) return;
      img.cachedTop = getElementDocumentTop(container);
      img.cachedHeight = container.offsetHeight;
    });
  };

  const handleParallax = () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    parallaxImages.forEach(img => {
      const top = img.cachedTop;
      const height = img.cachedHeight;
      if (top === undefined || height === undefined) return;
      
      // Perform transform only if container is within viewport boundaries
      if (scrollY + windowHeight > top && scrollY < top + height) {
        const scrolled = (scrollY + windowHeight) - top;
        const total = windowHeight + height;
        const percent = scrolled / total; // Percentage of scroll progress (0 to 1)
        
        // Map scroll percentage to translation range -8% to +8%
        const translateVal = (percent - 0.5) * 16;
        img.style.transform = `translate3d(0, ${translateVal}%, 0)`;
      }
    });
  };

  // Run initial calculations
  cachePositions();
  handleParallax();

  window.addEventListener('resize', cachePositions);
  window.addEventListener('scroll', handleParallax, { passive: true });
}

/* ==========================================================================
   Cinematic Preloader Management
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const handleDismiss = () => {
    // Add a 2000ms delay to allow loading bar & pulse animation to resolve beautifully
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 2000);
  };

  if (document.readyState === 'complete') {
    handleDismiss();
  } else {
    window.addEventListener('load', handleDismiss);
  }
}

/* ==========================================================================
   Heading Word-Mask Split Reveal
   ========================================================================== */
function initSplitText() {
  const titles = document.querySelectorAll('.section-title');
  titles.forEach(title => {
    const contents = Array.from(title.childNodes);
    title.innerHTML = '';
    
    contents.forEach(node => {
      // Handle plain text parts
      if (node.nodeType === Node.TEXT_NODE) {
        const words = node.textContent.split(' ');
        words.forEach(word => {
          if (!word.trim()) return;
          
          const mask = document.createElement('span');
          mask.className = 'word-mask';
          const inner = document.createElement('span');
          inner.className = 'word-inner';
          inner.textContent = word;
          
          mask.appendChild(inner);
          title.appendChild(mask);
          title.appendChild(document.createTextNode(' '));
        });
      } 
      // Handle styled spans (like italicized span words)
      else if (node.nodeName === 'SPAN') {
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        const inner = document.createElement('span');
        inner.className = 'word-inner italic-word';
        inner.textContent = node.textContent;
        
        mask.appendChild(inner);
        title.appendChild(mask);
        title.appendChild(document.createTextNode(' '));
      }
    });

    // Set stagger delays dynamically across all newly created words
    const innerWords = title.querySelectorAll('.word-inner');
    innerWords.forEach((word, idx) => {
      word.style.transitionDelay = `${idx * 0.08}s`;
    });
  });
}
