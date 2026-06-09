// --- Neural Network Canvas Particles ---
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.6 - 0.3;
    this.speedY = Math.random() * 0.6 - 0.3;
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    
    // Mouse interaction
    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.hypot(dx, dy);
      if (distance < mouse.radius) {
        let force = (mouse.radius - distance) / mouse.radius;
        this.x -= dx * force * 0.03;
        this.y -= dy * force * 0.03;
      }
    }
  }
  
  draw() {
    const isDark = !document.body.classList.contains('light-theme');
    ctx.fillStyle = isDark ? 'rgba(0, 242, 254, 0.4)' : 'rgba(124, 58, 237, 0.25)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 120);
  for (let i = 0; i < numberOfParticles; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  const isDark = !document.body.classList.contains('light-theme');
  const maxDistance = 120;
  
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let distance = Math.hypot(dx, dy);
      
      if (distance < maxDistance) {
        let opacity = (maxDistance - distance) / maxDistance * 0.15;
        ctx.strokeStyle = isDark ? `rgba(0, 242, 254, ${opacity})` : `rgba(124, 58, 237, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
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
  connectParticles();
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

// Start particles
resizeCanvas();
initParticles();
animateParticles();


// --- Typing Effect for Hero Subtitle ---
const typedWords = [
  'Machine Learning Models',
  'Deep Learning Pipelines',
  'Interactive React Apps',
  'Data-Driven Solutions',
  'Predictive ML Engines'
];
const typedElem = document.getElementById('typed');
let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
  if (!typedElem) return;
  const currentWord = typedWords[wordIndex];
  
  if (isDeleting) {
    typedElem.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;
    typeSpeed = 40; // delete faster
  } else {
    typedElem.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;
    typeSpeed = 90; // type speed
  }
  
  if (!isDeleting && letterIndex === currentWord.length) {
    isDeleting = true;
    typeSpeed = 2000; // pause before deleting
  } else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typedWords.length;
    typeSpeed = 500; // pause before typing next word
  }
  
  setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);


// --- Theme Toggle (Light / Dark) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

// Set initial theme based on preference or system settings
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
  if (themeToggleBtn) {
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
} else {
  document.body.classList.remove('light-theme');
  if (themeToggleBtn) {
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggleBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });
}


// --- Mobile Navigation Menu Toggle ---
const navToggleBtn = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-links a');

if (navToggleBtn && mobileMenu) {
  navToggleBtn.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    navToggleBtn.setAttribute('aria-expanded', String(isOpen));
    navToggleBtn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });

  // Close mobile menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      navToggleBtn.setAttribute('aria-expanded', 'false');
      navToggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}


// --- Skill Bar Animation on Scroll ---
const skillCards = document.querySelectorAll('.skill-card');
const skillsSection = document.getElementById('skills');

const animateSkills = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillCards.forEach(card => {
        const percent = card.getAttribute('data-percent');
        const progressBar = card.querySelector('.progress-bar');
        if (progressBar) {
          progressBar.style.width = percent + '%';
        }
      });
      // Unobserve once loaded
      observer.unobserve(entry.target);
    }
  });
};

const skillsObserver = new IntersectionObserver(animateSkills, {
  threshold: 0.15
});

if (skillsSection) {
  skillsObserver.observe(skillsSection);
}


// --- Project Category Filter ---
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Set active button style
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filterValue = btn.getAttribute('data-filter');
    
    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category').split(' ');
      if (filterValue === 'all' || categories.includes(filterValue)) {
        card.classList.remove('hidden');
        // Simple subtle animation on show
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
          card.style.transition = 'all 0.4s ease';
        }, 30);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// --- Active Nav Highlighting on Scroll ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 120) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href').slice(1) === current) {
      item.classList.add('active');
    }
  });
});


// --- Contact Form Mock Success Handling ---
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const submitBtnText = submitBtn.querySelector('span');
    const submitBtnIcon = submitBtn.querySelector('i');
    
    const origText = submitBtnText.textContent;
    submitBtn.disabled = true;
    submitBtnText.textContent = 'Sending...';
    submitBtnIcon.className = 'fa-solid fa-circle-notch fa-spin';
    
    // Simulate API fetch delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtnText.textContent = origText;
      submitBtnIcon.className = 'fa-solid fa-paper-plane';
      
      // Clear form
      contactForm.reset();
      
      // Show custom success toast message
      formFeedback.textContent = 'Message sent successfully! Omkar will get back to you soon.';
      formFeedback.className = 'form-feedback success';
      
      // Auto-clear message after 5 seconds
      setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
      }, 5000);
      
    }, 1500);
  });
}
