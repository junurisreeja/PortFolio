/* ========================================
   JUNURI SREEJA — PORTFOLIO JAVASCRIPT
   ======================================== */

// ================================
// LOADER
// ================================
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startRevealObserver();
  }, 2200);
});

// ================================
// SCROLL PROGRESS
// ================================
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (scrollTop / docHeight) * 100;
  document.getElementById('scroll-progress').style.width = pct + '%';

  // Navbar
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', scrollTop > 60);

  // Back to top
  document.getElementById('backToTop').classList.toggle('visible', scrollTop > 400);

  // Navbar active link
  updateActiveNav();
});

// ================================
// NAVBAR — HAMBURGER
// ================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

// ================================
// TYPING ANIMATION
// ================================
const phrases = [
  'Computer Science Student',
  'AI/ML Enthusiast',
  'Web Developer',
  'Problem Solver',
  'Full-Stack Developer'
];
let pIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const current = phrases[pIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 2000);
      return;
    }
    setTimeout(typeLoop, 80);
  } else {
    typedEl.textContent = current.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 45);
  }
}
setTimeout(typeLoop, 2600);

// ================================
// PARTICLE CANVAS
// ================================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.8 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '56,189,248' : '167,139,250';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56,189,248,${0.08 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ================================
// SCROLL REVEAL
// ================================
function startRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
          animateIfCounter(entry.target);
          animateSkillBars(entry.target);
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// ================================
// ANIMATED COUNTERS
// ================================
function animateIfCounter(el) {
  const counter = el.querySelector('.achievement-counter') || (el.classList.contains('achievement-counter') ? el : null);
  if (!counter) return;
  const target = parseInt(counter.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { counter.textContent = target + (target >= 100 ? '+' : '+'); clearInterval(timer); return; }
    counter.textContent = Math.floor(current) + '+';
  }, 16);
}

// Observe achievement cards specifically
const achObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target.querySelector('.achievement-counter');
      if (counter && !counter.classList.contains('animated')) {
        counter.classList.add('animated');
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = target >= 100 ? '+' : '+';
        let current = 0;
        const step = Math.max(1, target / 60);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { counter.textContent = target + suffix; clearInterval(timer); return; }
          counter.textContent = Math.floor(current) + suffix;
        }, 25);
      }
      achObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.achievement-card').forEach(c => achObserver.observe(c));

// ================================
// SKILL BARS
// ================================
function animateSkillBars(container) {
  const bars = container.querySelectorAll ? container.querySelectorAll('.skill-fill') : [];
  bars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    setTimeout(() => { bar.style.width = width + '%'; }, 200);
  });
}

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.skills-panel').forEach(p => skillObserver.observe(p));

// ================================
// SKILL TABS
// ================================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.skills-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('tab-' + btn.dataset.tab);
    if (panel) {
      panel.classList.add('active');
      panel.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; }, 100);
      });
      panel.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el, i) => {
        el.classList.remove('revealed');
        setTimeout(() => el.classList.add('revealed'), i * 80 + 100);
      });
    }
  });
});

// ================================
// PROJECT MODALS
// ================================
const modalData = [
  {
    title: 'Gunbun Restaurant Webpage',
    tag: 'Responsive Web Development',
    desc: 'A fully responsive and mobile-friendly restaurant website built with modern CSS techniques. Features an interactive menu, gallery, and contact section with a beautiful visual layout that works seamlessly across all devices.',
    features: [
      'Fully responsive design for mobile, tablet, and desktop',
      'Interactive menu with categories and filtering',
      'CSS Flexbox & Grid-based layout system',
      'Interactive gallery with hover effects',
      'Smooth navigation and scroll experience',
      'Optimized for GitHub Pages deployment'
    ],
    stack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'JavaScript'],
    live: 'https://junurisreeja.github.io/GunBun/',
    github: 'https://github.com/junurisreeja/GunBun'
  },
  {
    title: 'Resume Streamlining using GEN-AI',
    tag: 'AI-Powered Application',
    desc: 'An intelligent resume analysis tool powered by Google Gemini Pro Vision AI. The system analyzes resumes against job descriptions to provide ATS keyword matching, compatibility scores, and actionable improvement suggestions.',
    features: [
      'Google Gemini Pro Vision AI integration',
      'ATS (Applicant Tracking System) keyword analysis',
      'Resume-job description compatibility scoring',
      'Actionable improvement recommendations',
      'Flask REST API backend architecture',
      'Interactive and user-friendly frontend UI'
    ],
    stack: ['Python', 'Flask', 'Gemini Pro Vision', 'HTML', 'CSS', 'JavaScript'],
    live: null,
    github: 'https://github.com/junurisreeja'
  },
  {
    title: 'ResumeIQ — AI Resume Assistant',
    tag: 'Full-Stack AI Platform',
    desc: 'A comprehensive full-stack AI-powered resume analysis platform. Combines advanced NLP with intuitive design to help job seekers optimize their resumes for ATS systems, identify skill gaps, and improve their job application success rate.',
    features: [
      'Full-stack architecture with Flask REST APIs',
      'Advanced ATS keyword matching algorithm',
      'Skill-gap analysis and career recommendations',
      'Automated resume scoring system (0-100)',
      'PDF export with custom formatting',
      'User authentication and session management',
      'Real-time analysis feedback'
    ],
    stack: ['Python', 'Flask', 'AI/NLP', 'PDF Generation', 'Auth', 'HTML', 'CSS', 'JavaScript'],
    live: 'https://junurisreeja.github.io/ResumeIQ/',
    github: 'https://github.com/junurisreeja/ResumeIQ'
  }
];

function openModal(idx) {
  const data = modalData[idx];
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  const linksHtml = `
    <div class="modal-links">
      ${data.live ? `<a href="${data.live}" target="_blank" class="btn btn-primary btn-sm"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
      ${data.github ? `<a href="${data.github}" target="_blank" class="btn btn-outline btn-sm"><i class="fab fa-github"></i> GitHub</a>` : ''}
    </div>
  `;

  content.innerHTML = `
    <div class="modal-content-inner">
      <h2>${data.title}</h2>
      <span class="modal-tag">// ${data.tag}</span>
      <p>${data.desc}</p>
      <ul class="modal-features">
        ${data.features.map(f => `<li><i class="fas fa-chevron-right"></i>${f}</li>`).join('')}
      </ul>
      <div class="modal-stack">
        ${data.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
      ${linksHtml}
    </div>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ================================
// CONTACT FORM
// ================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.style.background = '';
      btn.disabled = false;
      e.target.reset();
    }, 3000);
  }, 1500);
});

// ================================
// SMOOTH SCROLL
// ================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ================================
// MOUSE PARALLAX ON HERO ORBS
// ================================
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const orb1 = document.querySelector('.orb1');
  const orb2 = document.querySelector('.orb2');
  if (orb1) orb1.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
});

// ================================
// CARD TILT EFFECT
// ================================
document.querySelectorAll('.project-card, .cert-card, .achievement-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    card.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
