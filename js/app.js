(function () {
  'use strict';
  /* ============ DOM REFERENCES ============ */
  const loader = document.getElementById('loader');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const themeToggle = document.getElementById('themeToggle');
  const musicToggle = document.getElementById('musicToggle');
  const backToTop = document.getElementById('backToTop');
  const particleCanvas = document.getElementById('particleCanvas');
  const typingText = document.getElementById('typingText');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const commandPalette = document.getElementById('commandPalette');
  const commandOverlay = document.getElementById('commandPaletteOverlay');
  const commandInput = document.getElementById('commandInput');
  const commandItems = document.querySelectorAll('.command-item');
  const carouselTrack = document.getElementById('testimonialTrack');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');
  const carouselDotsContainer = document.getElementById('carouselDots');
  /* ============ STATE ============ */
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let ringX = 0, ringY = 0;
  let isMenuOpen = false;
  let currentCarouselIndex = 0;
  let carouselAutoplay;
  /* ============ LOADING SCREEN ============ */
  window.addEventListener('load', function () {
    setTimeout(function () {
      loader.classList.add('loaded');
      document.body.style.overflow = 'visible';
      initRevealAnimations();
    }, 2200);
  });
  /* ============ CUSTOM CURSOR ============ */
  function isTouchDevice() {
    return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  }
  if (!isTouchDevice()) {
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    document.addEventListener('mousedown', function () {
      cursorRing.classList.add('click');
    });
    document.addEventListener('mouseup', function () {
      cursorRing.classList.remove('click');
    });
    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .magnetic-btn, .project-card, .skill-card, .service-card, input, textarea');
    interactiveElements.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursorRing.classList.add('hover');
      });
      el.addEventListener('mouseleave', function () {
        cursorRing.classList.remove('hover');
      });
    });
    // Cursor animation loop
    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.9;
      cursorY += (mouseY - cursorY) * 0.9;
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorDot.style.transform = 'translate(' + (cursorX - 3) + 'px, ' + (cursorY - 3) + 'px)';
      cursorRing.style.transform = 'translate(' + (ringX - 18) + 'px, ' + (ringY - 18) + 'px)';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }
  /* ============ MAGNETIC BUTTONS ============ */
  if (!isTouchDevice()) {
    document.querySelectorAll('.magnetic-btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.2) + 'px, ' + (y * 0.2) + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }
  /* ============ PARTICLE SYSTEM ============ */
  var ctx = particleCanvas.getContext('2d');
  var particles = [];
  var particleCount = 60;
  function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  function Particle() {
    this.x = Math.random() * particleCanvas.width;
    this.y = Math.random() * particleCanvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.4 + 0.1;
  }
  Particle.prototype.update = function () {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0) this.x = particleCanvas.width;
    if (this.x > particleCanvas.width) this.x = 0;
    if (this.y < 0) this.y = particleCanvas.height;
    if (this.y > particleCanvas.height) this.y = 0;
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(124, 58, 237, ' + this.opacity + ')';
    ctx.fill();
  };
  // Initialize particles
  for (var i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  function drawConnections() {
    for (var i = 0; i < particles.length; i++) {
      for (var j = i + 1; j < particles.length; j++) {
        var dx = particles[i].x - particles[j].x;
        var dy = particles[i].y - particles[j].y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 150) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(124, 58, 237, ' + (0.06 * (1 - distance / 150)) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }
  function animateParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(function (p) {
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
  /* ============ SCROLL HANDLING ============ */
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        var scrollY = window.scrollY;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var scrollPercent = (scrollY / docHeight) * 100;
        // Scroll progress bar
        scrollProgress.style.width = scrollPercent + '%';
        // Navbar scroll state
        if (scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        // Back to top visibility
        if (scrollY > 500) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
        // Active nav link based on scroll position
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  function updateActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var scrollY = window.scrollY + 200;
    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute('id');
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  /* ============ SMOOTH SCROLL ============ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        var offsetTop = target.offsetTop - 72;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
      // Close mobile menu if open
      if (isMenuOpen) toggleMobileMenu();
    });
  });
  /* ============ BACK TO TOP ============ */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  /* ============ MOBILE MENU ============ */
  function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    mobileMenu.classList.toggle('open');
    menuBtn.querySelector('.hamburger').classList.toggle('open');
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', toggleMobileMenu);
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (isMenuOpen) toggleMobileMenu();
    });
  });
  /* ============ THEME TOGGLE ============ */
  var currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon();
  themeToggle.addEventListener('click', function () {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
  });
  function updateThemeIcon() {
    var icon = themeToggle.querySelector('i');
    icon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
  /* ============ MUSIC TOGGLE ============ */
  var isMusicOn = false;
  musicToggle.addEventListener('click', function () {
    isMusicOn = !isMusicOn;
    var icon = musicToggle.querySelector('i');
    icon.className = isMusicOn ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
  });
  /* ============ TYPING ANIMATION ============ */
  var typingPhrases = [
    'Senior Full Stack Developer',
    'React & Next.js Expert',
    'Node.js Backend Architect',
    'UI/UX Enthusiast',
    'Open Source Contributor',
    'Problem Solver'
  ];
  var phraseIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typingSpeed = 80;
  function typeWriter() {
    var currentPhrase = typingPhrases[phraseIndex];
    if (isDeleting) {
      typingText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }
    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      typingSpeed = 500; // Pause before next
    }
    setTimeout(typeWriter, typingSpeed);
  }
  typeWriter();
  /* ============ SCROLL REVEAL ANIMATIONS ============ */
  function initRevealAnimations() {
    var revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }
  /* ============ ANIMATED COUNTERS ============ */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'));
    var duration = 2000;
    var start = 0;
    var startTime = null;
    function updateCounter(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var easeProgress = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(easeProgress * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(updateCounter);
  }
  // Observe counters
  var counterElements = document.querySelectorAll('.counter-number, .stat-number');
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counterElements.forEach(function (el) {
    counterObserver.observe(el);
  });
  /* ============ SKILL BARS ANIMATION ============ */
  var skillBars = document.querySelectorAll('.skill-bar-fill');
  var skillBarObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        skillBarObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(function (bar) {
    skillBarObserver.observe(bar);
  });
  /* ============ SKILLS FILTER ============ */
  var skillFilterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  var skillCards = document.querySelectorAll('.skill-card');
  skillFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      skillFilterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      skillCards.forEach(function (card) {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
  /* ============ PROJECTS FILTER ============ */
  var projectFilterBtns = document.querySelectorAll('.projects-filter .filter-btn');
  var projectCards = document.querySelectorAll('.project-card');
  projectFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      projectFilterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      projectCards.forEach(function (card) {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
  /* ============ TILT EFFECT ON PROJECT CARDS ============ */
  if (!isTouchDevice()) {
    document.querySelectorAll('.tilt-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (y - centerY) / 15;
        var rotateY = (centerX - x) / 15;
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }
  /* ============ TESTIMONIALS CAROUSEL ============ */
  var testimonialCards = document.querySelectorAll('.testimonial-card');
  var totalSlides = testimonialCards.length;
  // Create dots
  for (var d = 0; d < totalSlides; d++) {
    var dot = document.createElement('div');
    dot.className = 'carousel-dot' + (d === 0 ? ' active' : '');
    dot.setAttribute('data-index', d);
    dot.addEventListener('click', function () {
      goToSlide(parseInt(this.getAttribute('data-index')));
    });
    carouselDotsContainer.appendChild(dot);
  }
  function goToSlide(index) {
    currentCarouselIndex = index;
    carouselTrack.style.transform = 'translateX(-' + (index * 100) + '%)';
    var dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
  }
  carouselNext.addEventListener('click', function () {
    goToSlide((currentCarouselIndex + 1) % totalSlides);
  });
  carouselPrev.addEventListener('click', function () {
    goToSlide((currentCarouselIndex - 1 + totalSlides) % totalSlides);
  });
  // Autoplay carousel
  function startCarouselAutoplay() {
    carouselAutoplay = setInterval(function () {
      goToSlide((currentCarouselIndex + 1) % totalSlides);
    }, 5000);
  }
  function stopCarouselAutoplay() {
    clearInterval(carouselAutoplay);
  }
  startCarouselAutoplay();
  var carouselElement = document.getElementById('testimonialsCarousel');
  carouselElement.addEventListener('mouseenter', stopCarouselAutoplay);
  carouselElement.addEventListener('mouseleave', startCarouselAutoplay);
  /* ============ CONTACT FORM ============ */
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // Basic validation
    var name = document.getElementById('formName').value.trim();
    var email = document.getElementById('formEmail').value.trim();
    var subject = document.getElementById('formSubject').value.trim();
    var message = document.getElementById('formMessage').value.trim();
    if (!name || !email || !subject || !message) return;
    // Email validation
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return;
    // Show success
    formSuccess.classList.add('show');
    // Reset after 3 seconds
    setTimeout(function () {
      formSuccess.classList.remove('show');
      contactForm.reset();
    }, 3000);
  });
  /* ============ COMMAND PALETTE ============ */
  function openCommandPalette() {
    commandPalette.classList.add('open');
    commandOverlay.classList.add('open');
    commandInput.value = '';
    commandInput.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeCommandPalette() {
    commandPalette.classList.remove('open');
    commandOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  commandOverlay.addEventListener('click', closeCommandPalette);
  // Command palette search
  commandInput.addEventListener('input', function () {
    var query = this.value.toLowerCase();
    commandItems.forEach(function (item) {
      var text = item.querySelector('span').textContent.toLowerCase();
      item.style.display = text.includes(query) ? 'flex' : 'none';
    });
  });
  // Command palette actions
  commandItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var action = this.getAttribute('data-action');
      closeCommandPalette();
      switch (action) {
        case 'theme':
          themeToggle.click();
          break;
        case 'top':
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;
        default:
          var target = document.getElementById(action);
          if (target) {
            window.scrollTo({
              top: target.offsetTop - 72,
              behavior: 'smooth'
            });
          }
      }
    });
  });
  /* ============ KEYBOARD SHORTCUTS ============ */
  document.addEventListener('keydown', function (e) {
    // Ctrl/Cmd + K for command palette
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (commandPalette.classList.contains('open')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    }
    // Escape to close
    if (e.key === 'Escape') {
      if (commandPalette.classList.contains('open')) {
        closeCommandPalette();
      }
      if (isMenuOpen) {
        toggleMobileMenu();
      }
    }
  });
  /* ============ MOUSE-FOLLOW LIGHTING (HERO) ============ */
  if (!isTouchDevice()) {
    var heroSection = document.getElementById('hero');
    heroSection.addEventListener('mousemove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      heroSection.style.setProperty('--mouse-x', x + '%');
      heroSection.style.setProperty('--mouse-y', y + '%');
      // Move glow elements subtly
      var glow1 = heroSection.querySelector('.hero-glow-1');
      var glow2 = heroSection.querySelector('.hero-glow-2');
      if (glow1) {
        glow1.style.transform = 'translate(' + ((x - 50) * 0.3) + 'px, ' + ((y - 50) * 0.3) + 'px)';
      }
      if (glow2) {
        glow2.style.transform = 'translate(' + ((x - 50) * -0.2) + 'px, ' + ((y - 50) * -0.2) + 'px)';
      }
    });
  }
  /* ============ PARALLAX ON SCROLL ============ */
  if (!isTouchDevice()) {
    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      var heroGlows = document.querySelectorAll('.hero-glow');
      heroGlows.forEach(function (glow, i) {
        var speed = i === 0 ? 0.3 : 0.2;
        glow.style.marginTop = (scrollY * speed) + 'px';
      });
    }, { passive: true });
  }
  /* ============ CSS ANIMATION HELPER ============ */
  // Add fadeInUp keyframe dynamically
  var styleSheet = document.createElement('style');
  styleSheet.textContent = '@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }';
  document.head.appendChild(styleSheet);
  /* ============ LAZY REVEAL STAGGER ============ */
  // Stagger animation for grid items
  function staggerReveal(selector) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var children = entry.target.querySelectorAll('.glass-card, .skill-card, .project-card, .service-card, .achievement-card, .stat-card');
          children.forEach(function (child, index) {
            child.style.transitionDelay = (index * 0.08) + 's';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(selector).forEach(function (el) {
      observer.observe(el);
    });
  }
  staggerReveal('.skills-grid');
  staggerReveal('.projects-grid');
  staggerReveal('.services-grid');
  staggerReveal('.achievements-grid');
  staggerReveal('.stats-grid');
  /* ============ GLOWING BORDER EFFECT ============ */
  if (!isTouchDevice()) {
    document.querySelectorAll('.glass-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        card.style.setProperty('--glow-x', x + 'px');
        card.style.setProperty('--glow-y', y + 'px');
        // Dynamic border glow
        card.style.borderImage = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(124,58,237,0.3), transparent 60%) 1';
      });
      card.addEventListener('mouseleave', function () {
        card.style.borderImage = 'none';
        card.style.borderColor = 'var(--glass-border)';
      });
    });
  }
  /* ============ SCROLL INDICATOR HIDE ============ */
  var scrollIndicator = document.getElementById('scrollIndicator');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 200) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.visibility = 'hidden';
    } else {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.visibility = 'visible';
    }
  }, { passive: true });
  /* ============ PERFORMANCE: Reduce particles on low-end devices ============ */
  if (window.innerWidth < 768) {
    particleCount = 20;
    particles.splice(20);
  }
  /* ============ SERVICE WORKER REGISTRATION (OPTIONAL) ============ */
  // Uncomment below for PWA support
  // if ('serviceWorker' in navigator) {
  //   navigator.serviceWorker.register('/sw.js');
  // }
})();