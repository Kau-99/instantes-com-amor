/**
 * Instantes com Amor — Interactive Core
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initCursor();
  initCanvas();
  initScrollReveal();
  initLightbox();
  initFAQ();
  initWhatsAppForm();
  
  setTimeout(() => {
    document.body.classList.remove('loading');
  }, 100);
});

/* === MOBILE MENU === */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const backdrop = document.getElementById('navBackdrop');
  const navItems = document.querySelectorAll('.nav-item');

  if(!menuBtn) return;

  function toggleMenu() {
    const isActive = navLinks.classList.toggle('active');
    backdrop.classList.toggle('active');
    menuBtn.setAttribute('aria-expanded', isActive);
    
    const icon = menuBtn.querySelector('i');
    if(isActive) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }

  menuBtn.addEventListener('click', toggleMenu);
  backdrop.addEventListener('click', toggleMenu);

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/* === CUSTOM CURSOR SEGURO === */
function initCursor() {

  if (window.matchMedia("(pointer: coarse)").matches) return; 

  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  const targets = document.querySelectorAll('.hover-target, button, a, select, input');

  document.body.classList.add('custom-cursor-active');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let posX = window.innerWidth / 2, posY = window.innerHeight / 2;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  function animateFollower() {
    posX += (mouseX - posX) / 6;
    posY += (mouseY - posY) / 6;
    follower.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  targets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      follower.classList.add('active');
      cursor.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
      follower.classList.remove('active');
      cursor.style.opacity = '1';
    });
  });
}

/* === CINEMATIC PARTICLES OTIMIZADO === */
function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if(!canvas) return;

  const ctx = canvas.getContext('2d');
  const heroSection = document.getElementById('home');
  let w, h, particles = [];
  let isAnimating = false;
  let animationFrameId;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    createParticles();
  };

  function createParticles() {
    particles = [];
    const count = Math.floor(w * h / 40000); 
    for(let i=0; i<count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        s: Math.random() * 2,
        a: Math.random() * 0.4
      });
    }
  }

  function draw() {
    if (!isAnimating) return;
    
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if(p.x < 0) p.x = w; if(p.x > w) p.x = 0;
      if(p.y < 0) p.y = h; if(p.y > h) p.y = 0;
      
      ctx.fillStyle = `rgba(200, 180, 140, ${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
      ctx.fill();
    });
    animationFrameId = requestAnimationFrame(draw);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isAnimating = entry.isIntersecting;
      if (isAnimating) {
        draw();
      } else {
        cancelAnimationFrame(animationFrameId);
      }
    });
  }, { threshold: 0 });

  observer.observe(heroSection);
  window.addEventListener('resize', resize);
  resize();
}

/* === SCROLL REVEAL & REVELAÇÃO QUÍMICA === */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-text, .polaroid');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translate(0) rotate(var(--r, 0deg))';
        
        if(entry.target.classList.contains('polaroid')) {
          entry.target.classList.add('revealed');
        }

        observer.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.1 }); 

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'all 1.2s cubic-bezier(0.19, 1, 0.22, 1)';
    
    if(el.classList.contains('reveal-up')) el.style.transform = 'translateY(40px)';
    else if(el.classList.contains('reveal-left')) el.style.transform = 'translateX(-40px)';
    else if(el.classList.contains('reveal-right')) el.style.transform = 'translateX(40px)';
    else if(el.classList.contains('reveal-text')) el.style.transform = 'translateY(100%)'; 
    
    observer.observe(el);
  });
}

/* === LIGHTBOX === */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const triggers = document.querySelectorAll('.polaroid');
  const closeBtn = document.querySelector('.lb-close');

  if(!lb) return;

  triggers.forEach(t => {
    t.addEventListener('click', () => {
      const img = t.querySelector('img').src;
      const cap = t.querySelector('.handwritten').innerText;
      lbImg.src = img;
      lbCap.innerText = cap;
      lb.classList.add('active');
      document.body.style.overflow = 'hidden'; 
    });
  });

  const close = () => {
    lb.classList.remove('active');
    document.body.style.overflow = ''; 
  };

  closeBtn.addEventListener('click', close);
  lb.addEventListener('click', (e) => { 
    if(e.target === lb || e.target.classList.contains('lb-backdrop')) close(); 
  });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });
}

/* === FAQ ACCORDION === */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Fecha todos
      faqItems.forEach(acc => {
        acc.classList.remove('active');
        acc.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Abre o clicado se não estava ativo
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* === FORMULÁRIO WHATSAPP === */
function initWhatsAppForm() {
  const form = document.getElementById('wa-form');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const evento = document.getElementById('evento').value;
    const rawDate = document.getElementById('data').value;
    const horario = document.getElementById('horario').value; // Capturando o horário
    const local = document.getElementById('local').value;
    
    const [year, month, day] = rawDate.split('-');
    const dataFormatada = `${day}/${month}/${year}`;
    
    const telefone = "5521971313930"; 
    
   // Texto atualizado com uma pegada mais afetiva e organizada
    const texto = `Olá, *Instantes com Amor*! 🤎📸%0A%0AEstou passando pelo site e gostaria de solicitar um orçamento para eternizar um momento especial. Abaixo estão os detalhes:%0A%0A✨ *Tipo de Evento:* ${evento}%0A📅 *Data:* ${dataFormatada}%0A⏰ *Horário:* ${horario}%0A📍 *Local:* ${local}%0A%0AAguardo o retorno de vocês para conversarmos sobre! 🥰`;
    
    const url = `https://wa.me/${5521971313930}?text=${texto}`;
    window.open(url, '_blank');
  });
}
