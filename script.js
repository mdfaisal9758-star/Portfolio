/* ==========================================
   PORTFOLIO - script.js
   Mohd Faisal
   ========================================== */

// ==========================================
// 1. TYPING EFFECT
// ==========================================
const roles = [
  'Full Stack Developer',
  'React Specialist',
  'UI/UX Enthusiast',
  'Open Source Contributor'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedEl = document.getElementById('typed');

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typedEl.textContent = currentRole.slice(0, ++charIndex);
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedEl.textContent = currentRole.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();


// ==========================================
// 2. SCROLL FADE-IN ANIMATIONS
// ==========================================
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.fade-in').forEach((el) => {
  fadeObserver.observe(el);
});


// ==========================================
// 3. COUNTER ANIMATION
//    Projects: 10+  |  Clients: 3+
//    Experience: 1+ |  GitHub Stars: 30+
// ==========================================
function animateCounter(id, targetValue, suffix = '') {
  const el = document.getElementById(id);
  let current = 0;
  const increment = targetValue / 50;

  const timer = setInterval(() => {
    current = Math.min(current + increment, targetValue);
    el.textContent = Math.floor(current) + suffix;
    if (current >= targetValue) clearInterval(timer);
  }, 30);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      animateCounter('c1', 10, '+');   // Projects Done
      animateCounter('c2', 3, '+');    // Happy Clients
      animateCounter('c3', 1, '+');    // Year Experience
      animateCounter('c4', 30, '+');   // GitHub Stars
      statsObserver.disconnect();
    }
  }
);

const firstStat = document.getElementById('c1');
if (firstStat) statsObserver.observe(firstStat);


// ==========================================
// 4. CONTACT FORM SEND BUTTON
// ==========================================
const sendBtn = document.getElementById('sendBtn');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    sendBtn.textContent = 'Message Sent ✓';
    sendBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    setTimeout(() => {
      sendBtn.textContent = 'Send Message';
      sendBtn.style.background = '';
    }, 2500);
  });
}


// ==========================================
// 5. ACTIVE NAV LINK ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => { link.style.color = ''; });
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.style.color = 'var(--primary)';
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach((section) => navObserver.observe(section));


// ==========================================
// 6. NAV SHADOW ON SCROLL
// ==========================================
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
});
