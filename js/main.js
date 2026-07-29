/* ============================================
   BOLSHEKSHOP - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  
  // ===== MOBILE MENU =====
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (menuClose && mobileMenu) {
    menuClose.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  
  // Close menu on link click
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
    }
    
    lastScroll = currentScroll;
  });
  
  // ===== VIN FORM =====
  const vinForm = document.getElementById('vinForm');
  const vinInput = document.getElementById('vinInput');
  const vinPhone = document.getElementById('vinPhone');
  
  if (vinForm) {
    vinForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const vin = vinInput?.value.trim().toUpperCase();
      const phone = vinPhone?.value.trim();
      
      if (!vin || vin.length < 11) {
        alert('Пожалуйста, введите корректный VIN-код (минимум 11 символов)');
        return;
      }
      
      if (!phone || phone.length < 10) {
        alert('Пожалуйста, введите номер телефона');
        return;
      }
      
      // Format phone for WhatsApp
      let formattedPhone = phone.replace(/\D/g, '');
      if (formattedPhone.startsWith('8')) {
        formattedPhone = '7' + formattedPhone.slice(1);
      }
      
      const message = `Здравствуйте! Мне нужно подобрать запчасти по VIN: ${vin}. Мой телефон: ${phone}`;
      const whatsappUrl = `https://wa.me/77072472364?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }
  
  // ===== VIN INPUT UPPERCASE =====
  if (vinInput) {
    vinInput.addEventListener('input', function() {
      this.value = this.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17);
    });
  }
  
  // ===== PHONE INPUT FORMAT =====
  if (vinPhone) {
    vinPhone.addEventListener('input', function() {
      let value = this.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);
      
      if (value.length > 0) {
        if (value[0] === '8') {
          value = '7' + value.slice(1);
        }
        
        let formatted = '+' + value[0];
        if (value.length > 1) formatted += ' ' + value.slice(1, 4);
        if (value.length > 4) formatted += ' ' + value.slice(4, 7);
        if (value.length > 7) formatted += ' ' + value.slice(7, 9);
        if (value.length > 9) formatted += ' ' + value.slice(9, 11);
        
        this.value = formatted;
      }
    });
  }
  
  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ===== SCROLL REVEAL ANIMATION =====
  const revealElements = document.querySelectorAll('.catalog-card, .advantage-card, .step, .review-card, .parts-item');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`;
    revealObserver.observe(el);
  });
  
  // ===== LAZY LOAD IMAGES (if any added later) =====
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
    });
  }
  
});
