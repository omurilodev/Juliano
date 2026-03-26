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
    '.about-text',
    '.about-portrait',
    '.tcc-header',
    '.tcc-card',
    '.journey-item',
    '.section-title',
    '.path-step',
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
    
    .about-text.reveal .indicator {
        width: 60px;
        transition: width 1.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s;
    }
`;
document.head.appendChild(style);
