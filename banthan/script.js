// ==================== INIT AOS ANIMATION ====================
AOS.init({
  duration: 1000,
  offset: 100,
  once: true,
  easing: 'ease-out-cubic'
});

// ==================== THEME TOGGLER ====================
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
  } else {
    themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
  }
}

// ==================== MOBILE MENU ====================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close menu when clicking on link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.padding = '0.5rem 0';
    navbar.style.background = 'var(--card-bg)';
  } else {
    navbar.style.padding = '1rem 0';
  }
});

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ==================== CONTACT FORM ====================
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(contactForm);
  const name = formData.get('text');
  const email = formData.get('email');
  const message = formData.get('textarea');
  
  // Simple validation
  if (name && email && message) {
    alert(`Cảm ơn ${name}! Tin nhắn của bạn đã được gửi thành công ✨`);
    contactForm.reset();
  } else {
    alert('Vui lòng điền đầy đủ thông tin!');
  }
});

// ==================== SKILL PROGRESS ANIMATION ====================
const skillsSection = document.querySelector('.skills');
const progressBars = document.querySelectorAll('.progress');

let animated = false;

window.addEventListener('scroll', () => {
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight * 0.8;
  
  if (sectionTop < triggerPoint && !animated) {
    progressBars.forEach(bar => {
      const width = bar.style.getPropertyValue('--width');
      bar.style.width = width;
    });
    animated = true;
  }
});

// ==================== PARALLAX EFFECT FOR HERO ====================
const heroImage = document.querySelector('.hero-image');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const ParallaxSpeed = scrolled * 0.3;
  
  if (heroImage) {
    heroImage.style.transform = `translateY(${ParallaxSpeed}px)`;
  }
});

// ==================== TYPING EFFECT FOR SUBTITLE (OPTIONAL) ====================
const subtitle = document.querySelector('.subtitle');
const texts = [
  'Sinh viên FPT Polytechnic | Web Developer | Creative Designer',
  'Đam mê tạo ra trải nghiệm web tuyệt vời ✨',
  'Biến ý tưởng thành hiện thực 💻'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
    subtitle.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    subtitle.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }
  
  let typeSpeed = isDeleting ? 50 : 100;
  
  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typeSpeed = 500;
  }
  
  setTimeout(typeEffect, typeSpeed);
}

// Start typing effect after page load
setTimeout(typeEffect, 1500);

// ==================== CUSTOM CURSOR (OPTIONAL - FOR DESKTOP) ====================
if (window.matchMedia('(pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #6366f1;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s;
    display: none;
  `;
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });
  
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.background = 'rgba(99, 102, 241, 0.2)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.background = 'transparent';
    });
  });
}

console.log('🎉 Web profile đã sẵn sàng!!');