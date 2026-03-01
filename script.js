/* ============================================
   PORTFOLIO – Karthikeyan A
   JavaScript: Particles, Cursor Glow, Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero');
  const reveals = document.querySelectorAll('.reveal');
  const skillFills = document.querySelectorAll('.skill-fill, .lc-bar-fill');
  const statNums = document.querySelectorAll('.stat-num, .lc-stat-val, .lc-total-num');
  const cursorGlow = document.getElementById('cursorGlow');
  const canvas = document.getElementById('particleCanvas');

  // ---- MOBILE OVERLAY ----
  const overlay = document.createElement('div');
  overlay.classList.add('nav-overlay');
  document.body.appendChild(overlay);

  // ========================================
  // PARTICLE SYSTEM
  // ========================================
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.1;
      this.hue = Math.random() > 0.5 ? 250 : 165; // purple or teal
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // mouse interaction
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        this.x -= dx * force * 0.01;
        this.y -= dy * force * 0.01;
        this.opacity = Math.min(this.opacity + 0.02, 0.6);
      }

      if (this.x < 0 || this.x > canvas.width ||
        this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(80, Math.floor(window.innerWidth / 15));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const opacity = (1 - dist / 120) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawConnections();
    animFrame = requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  // ========================================
  // CURSOR GLOW
  // ========================================
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  // hide on mobile
  if ('ontouchstart' in window) {
    cursorGlow.style.display = 'none';
  }

  // ========================================
  // NAVBAR SCROLL
  // ========================================
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ========================================
  // MOBILE NAV
  // ========================================
  function toggleMobileNav() {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    overlay.classList.toggle('visible');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleMobileNav);
  overlay.addEventListener('click', toggleMobileNav);

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) toggleMobileNav();
    });
  });

  // ========================================
  // ACTIVE NAV LINK
  // ========================================
  function updateActiveLink() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < bottom) {
        navLinkItems.forEach(link => {
          if (!link.classList.contains('cta-link')) {
            link.classList.remove('active');
          }
          if (link.getAttribute('href') === `#${id}` && !link.classList.contains('cta-link')) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ========================================
  // SCROLL REVEAL
  // ========================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  reveals.forEach(el => revealObserver.observe(el));

  // ========================================
  // SKILL BAR ANIMATION
  // ========================================
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const target = fill.getAttribute('data-width');
          setTimeout(() => {
            fill.style.width = target + '%';
            fill.classList.add('animated');
          }, 250);
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillFills.forEach(bar => skillObserver.observe(bar));

  // ========================================
  // STAT COUNT-UP
  // ========================================
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const end = parseInt(el.getAttribute('data-count'), 10);
          countUp(el, 0, end, 1000);
          statObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNums.forEach(num => statObserver.observe(num));

  function countUp(el, start, end, duration) {
    const range = end - start;
    const t0 = performance.now();

    function step(now) {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + range * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ========================================
  // SMOOTH SCROLL
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const id = anchor.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - navbar.offsetHeight,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================================
  // TILT EFFECT ON SKILL CARDS
  // ========================================
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ========================================
  // TYPEWRITER EFFECT
  // ========================================
  const typewriterEl = document.querySelector('.typewriter-text');
  const cursorEl = document.querySelector('.type-cursor');
  const fullName = 'Karthikeyan A.';
  let charIndex = 0;

  function typeWriter() {
    if (charIndex < fullName.length) {
      const currentText = fullName.substring(0, charIndex + 1);
      // Apply gradient to "A." part
      if (charIndex >= 12) {
        typewriterEl.innerHTML = fullName.substring(0, 12) + '<span class="name-outline">' + fullName.substring(12, charIndex + 1).replace('.', '<span class="name-accent">.</span>') + '</span>';
      } else {
        typewriterEl.textContent = currentText;
      }
      charIndex++;
      setTimeout(typeWriter, 100 + Math.random() * 60);
    } else {
      // Hide cursor after typing is done
      setTimeout(() => {
        cursorEl.style.animation = 'none';
        cursorEl.style.opacity = '0';
        cursorEl.style.transition = 'opacity 0.5s';
      }, 1500);
    }
  }

  // Start typewriter after a small delay
  setTimeout(typeWriter, 800);

  // ---- INIT ----
  handleNavScroll();
  updateActiveLink();
});
