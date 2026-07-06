/**
 * Vicky Patel Portfolio Interactive Script
 * Redesigned to match functionality of buildwithsatyam.in
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. Navigation and Header Logic
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  // Navbar sticky scroll background transition
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run initially
  
  // Mobile Nav Toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !expanded);
      navLinks.classList.toggle('active');
      
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });
  }

  // Close mobile nav when clicking a link
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      }
    });
  });

  // Active section highlights on scroll
  const sections = document.querySelectorAll('section[id]');
  const highlightActiveLink = () => {
    const scrollPosition = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        links.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === `#${sectionId}`) {
            a.classList.add('active');
          }
        });
      }
    });
  };
  
  window.addEventListener('scroll', highlightActiveLink);

  /* ==========================================================================
     2. Hero Phone Screenshot Slideshow (Carousel)
     ========================================================================== */
  const phoneCarousel = document.querySelector('.hero-phone-carousel');
  const phoneDots = document.querySelectorAll('.hero-phone-dot');
  const phoneCaption = document.getElementById('phone-slide-caption');
  
  const slidesInfo = [
    { caption: "PoolPal — Live tracking and ride sharing app", text: "PoolPal Screen" },
    { caption: "Zenfoo — Multi-vendor retail & food delivery platform", text: "Zenfoo Screen" },
    { caption: "Astrosane — On-demand consultation powered by Agora RTC", text: "Astrosane Screen" }
  ];
  
  let currentSlideIndex = 0;
  let carouselInterval;
  
  const updatePhoneCarousel = (index) => {
    if (!phoneCarousel) return;
    
    currentSlideIndex = index;
    
    // Shift track: there are 3 slides, so translate by index * -33.333%
    const percentage = index * -33.333;
    phoneCarousel.style.transform = `translateX(${percentage}%)`;
    
    // Update active tab dot
    phoneDots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
    
    // Update caption smoothly
    if (phoneCaption) {
      phoneCaption.style.opacity = '0';
      setTimeout(() => {
        phoneCaption.innerText = slidesInfo[index].caption;
        phoneCaption.style.opacity = '1';
      }, 150);
    }
  };
  
  const startCarouselAutoSlide = () => {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
      let nextIndex = (currentSlideIndex + 1) % slidesInfo.length;
      updatePhoneCarousel(nextIndex);
    }, 4500);
  };
  
  if (phoneCarousel && phoneDots.length > 0) {
    // Add click listeners to dots
    phoneDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        updatePhoneCarousel(index);
        startCarouselAutoSlide(); // Reset timer on click
      });
    });
    
    // Setup transition fade for caption initial styles
    if (phoneCaption) {
      phoneCaption.style.transition = 'opacity 0.2s ease-in-out';
    }
    
    // Start automated cycle
    startCarouselAutoSlide();
  }

  /* ==========================================================================
     3. Case Study Details Modals
     ========================================================================== */
  const workCards = document.querySelectorAll('.work-card');
  const modals = document.querySelectorAll('.modal-overlay');
  
  const openModal = (modalId) => {
    const targetModal = document.getElementById(modalId);
    if (targetModal) {
      targetModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
      
      // Focus on Close Button for accessibility
      const closeBtn = targetModal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }
  };
  
  const closeModal = (modal) => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore background scroll
  };
  
  // Attach listeners to trigger cards
  workCards.forEach(card => {
    const modalId = card.getAttribute('data-modal');
    
    card.addEventListener('click', () => openModal(modalId));
    
    // Allow keyboard activation (Enter key)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        openModal(modalId);
      }
    });
  });
  
  // Close buttons and backdrop click behavior
  modals.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });
  
  // Close open modal via Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-overlay.active');
      if (activeModal) closeModal(activeModal);
    }
  });

  /* ==========================================================================
     4. FAQ Accordions (Smooth Height Animations)
     ========================================================================== */
  const faqCards = document.querySelectorAll('.faq-card');
  
  faqCards.forEach(card => {
    const header = card.querySelector('.faq-header');
    const body = card.querySelector('.faq-body');
    const icon = card.querySelector('.faq-icon i');
    
    if (header && body) {
      header.addEventListener('click', () => {
        const isActive = card.classList.contains('active');
        
        // Collapse all other active FAQs first for a clean look
        faqCards.forEach(otherCard => {
          if (otherCard !== card && otherCard.classList.contains('active')) {
            otherCard.classList.remove('active');
            const otherHeader = otherCard.querySelector('.faq-header');
            const otherBody = otherCard.querySelector('.faq-body');
            const otherIcon = otherCard.querySelector('.faq-icon i');
            
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
            if (otherBody) otherBody.style.maxHeight = '0';
            if (otherBody) otherBody.style.opacity = '0';
            if (otherIcon) otherIcon.className = 'fa-solid fa-plus';
          }
        });
        
        // Toggle the clicked FAQ state
        if (isActive) {
          card.classList.remove('active');
          header.setAttribute('aria-expanded', 'false');
          body.style.maxHeight = '0';
          body.style.opacity = '0';
          if (icon) icon.className = 'fa-solid fa-plus';
        } else {
          card.classList.add('active');
          header.setAttribute('aria-expanded', 'true');
          body.style.maxHeight = body.scrollHeight + 'px';
          body.style.opacity = '1';
          if (icon) icon.className = 'fa-solid fa-plus'; // Rotated via CSS transition on .faq-icon
        }
      });
    }
  });

  /* ==========================================================================
     5. Contact Form Submissions
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('btn-submit-contact');
      if (!submitBtn) return;
      
      const btnSpan = submitBtn.querySelector('span');
      const btnIcon = submitBtn.querySelector('i');
      
      // Store original contents
      const originalText = btnSpan ? btnSpan.innerText : 'Send message';
      const originalIconClass = btnIcon ? btnIcon.className : 'fa-solid fa-paper-plane';
      
      // Update state to loading
      submitBtn.disabled = true;
      if (btnSpan) btnSpan.innerText = 'Sending...';
      if (btnIcon) btnIcon.className = 'fa-solid fa-circle-notch fa-spin';
      
      // Simulate network request
      setTimeout(() => {
        alert('Thank you! Your message has been sent successfully. Vicky will get back to you soon.');
        contactForm.reset();
        
        // Restore button state
        submitBtn.disabled = false;
        if (btnSpan) btnSpan.innerText = originalText;
        if (btnIcon) btnIcon.className = originalIconClass;
      }, 1500);
    });
  }

});
