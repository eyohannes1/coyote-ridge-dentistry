// ========================================
// Coyote Ridge Dentistry - Interactive Features
// ========================================

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      const headerOffset = window.innerWidth >= 1024 ? 80 : 64;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Update active nav state
      updateActiveNav(this.getAttribute('href'));
    }
  });
});

// Update Active Navigation State
function updateActiveNav(targetId) {
  // Desktop nav
  document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === targetId) {
      link.classList.add('active');
    }
  });

  // Mobile nav
  document.querySelectorAll('.mobile-nav .nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === targetId) {
      item.classList.add('active');
    }
  });
}

// Intersection Observer for Scroll-based Active Nav
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        updateActiveNav(id);
      }
    });
  },
  {
    threshold: 0.3,
    rootMargin: '-100px 0px -66%'
  }
);

sections.forEach(section => {
  navObserver.observe(section);
});

// Form Submission Handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;

    // Show loading state
    submitButton.innerHTML = '<span class="material-icons-outlined">hourglass_empty</span> Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      // Success state
      submitButton.innerHTML = '<span class="material-icons-outlined">check_circle</span> Sent Successfully!';
      submitButton.style.background = 'var(--success)';

      // Reset form
      contactForm.reset();

      // Reset button after 3 seconds
      setTimeout(() => {
        submitButton.innerHTML = originalText;
        submitButton.style.background = '';
        submitButton.disabled = false;
      }, 3000);
    }, 1500);
  });
}

// Mobile Menu Logic
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function toggleMenu() {
  mobileMenuOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : ''; // Prevent body scroll
}

if (menuToggle) {
  menuToggle.addEventListener('click', toggleMenu);
}

if (mobileMenuClose) {
  mobileMenuClose.addEventListener('click', toggleMenu);
}

// Close menu when clicking backdrop
if (mobileMenuOverlay) {
  mobileMenuOverlay.addEventListener('click', (e) => {
    if (e.target === mobileMenuOverlay) {
      toggleMenu();
    }
  });
}

// Close menu when a link is clicked
mobileNavLinks.forEach(link => {
  link.addEventListener('click', toggleMenu);
});

// Add hover effect to service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px)';
  });

  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0)';
  });
});

// Lazy Loading for Images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Add animation on scroll for service cards
const animateOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        animateOnScroll.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1
  }
);

// Apply initial state and observe
document.querySelectorAll('.service-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  animateOnScroll.observe(card);
});

// Header Shadow on Scroll
let lastScroll = 0;
const mobileHeader = document.querySelector('.mobile-header');
const desktopHeader = document.querySelector('.desktop-header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 10) {
    if (mobileHeader) mobileHeader.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
    if (desktopHeader) desktopHeader.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
  } else {
    if (mobileHeader) mobileHeader.style.boxShadow = 'none';
    if (desktopHeader) desktopHeader.style.boxShadow = 'none';
  }

  lastScroll = currentScroll;
});

// Phone Number Click Tracking (for analytics)
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    console.log('Phone number clicked:', link.href);
    // Add analytics tracking here if needed
  });
});

// Appointment Button Click Tracking
document.querySelectorAll('a[href="#contact"], .btn-primary').forEach(button => {
  button.addEventListener('click', () => {
    console.log('Appointment button clicked');
    // Add analytics tracking here if needed
  });
});

// Add ripple effect to buttons
function createRipple(event) {
  const button = event.currentTarget;
  const ripple = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  ripple.style.width = ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  ripple.style.top = `${event.clientY - button.offsetTop - radius}px`;
  ripple.classList.add('ripple');

  const existingRipple = button.querySelector('.ripple');
  if (existingRipple) {
    existingRipple.remove();
  }

  button.appendChild(ripple);
}

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
  .btn-primary, .btn-outline {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Apply ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-outline').forEach(button => {
  button.addEventListener('click', createRipple);
});

// Console welcome message
console.log('%c🦷 Coyote Ridge Dentistry', 'font-size: 20px; font-weight: bold; color: #39B5A3;');
console.log('%cWebsite built with UI/UX Pro Max design system', 'font-size: 12px; color: #64748B;');

// Performance monitoring
window.addEventListener('load', () => {
  const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
  console.log(`Page loaded in ${loadTime}ms`);
});
