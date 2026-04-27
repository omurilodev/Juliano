document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for entrance animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Elements to animate
  const animElements = [
    '.hero-content h1',
    '.hero-content p',
    '.hero-btns',
    '.hero-visual',
    '.topics-list li',
    '.description-cols',
    '.tcc-header',
    '.tcc-card',
    '.journey-item',
    '.section-title',
    '.section-title-left',
    '.organic-portrait',
    '.timeline-step',
  ];

  animElements.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add('hidden-state');
      observer.observe(el);
    });
  });

  // Add staggered delay for cards and journey items
  document.querySelectorAll('.tcc-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });

  document.querySelectorAll('.journey-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
  });

    // Header sticky logic
    const header = document.querySelector('header');
  
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Add/remove scrolled class for glassmorphism effect after 10px
      if (scrollTop > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Parallax effect for Hero Brain
    const brainBg = document.querySelector('.hero-brain-bg');
    if (brainBg) {
      window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Calculate offset (very subtle movement)
        const moveX = (window.innerWidth / 2 - mouseX) / 45;
        const moveY = (window.innerHeight / 2 - mouseY) / 45;
        
        // Apply transform while maintaining the CSS translateY(-50%)
        brainBg.style.transform = `translateY(-50%) translate(${moveX}px, ${moveY}px)`;
      });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
      });

      // Close menu when clicking a link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }
  });

// CSS for the hidden and reveal states (added via JS injection or manually in style.css)
const style = document.createElement('style');
style.textContent = `
    .hidden-state {
        opacity: 0;
        transform: translateY(20px);
        filter: blur(4px);
        transition: 
            opacity 1.4s cubic-bezier(0.2, 0.8, 0.2, 1),
            transform 1.4s cubic-bezier(0.2, 0.8, 0.2, 1),
            filter 1.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        will-change: opacity, transform, filter;
    }
    
    .reveal {
        opacity: 1;
        transform: translateY(0);
        filter: blur(0);
    }
    
    .hero-visual.reveal {
        transform: scale(1);
    }
`;
document.head.appendChild(style);
