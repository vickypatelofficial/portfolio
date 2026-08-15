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
    { caption: "PoolPal — India's Smart Carpooling & Ridesharing Platform (poolpal.in)", text: "PoolPal Screen" },
    { caption: "Zenfoo — Hyperlocal Grocery & Food Delivery Ecosystem", text: "Zenfoo Screen" },
    { caption: "AstroSane — Real-Time Astrology Consultation & Puja Portal (astrosane.com)", text: "AstroSane Screen" },
    { caption: "Chhavi Nirman — Professional Political & Festival Graphics Platform (chhavinirman.com)", text: "Chhavi Nirman Screen" }
  ];
  
  let currentSlideIndex = 0;
  let carouselInterval;
  
  const updatePhoneCarousel = (index) => {
    if (!phoneCarousel) return;
    
    currentSlideIndex = index;
    
    // Shift track: translate by index * -(100 / count)%
    const count = slidesInfo.length;
    const percentage = index * -(100 / count);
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
     5. Contact Form Submissions (Direct Email to vickypatel19092002@gmail.com)
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('btn-submit-contact');
      if (!submitBtn) return;
      
      const btnSpan = submitBtn.querySelector('span');
      const btnIcon = submitBtn.querySelector('i');
      
      const name = document.getElementById('contact-name')?.value || '';
      const email = document.getElementById('contact-email')?.value || '';
      const phone = document.getElementById('contact-phone')?.value || '';
      const subject = document.getElementById('contact-subject')?.value || 'Portfolio Inquiry';
      const message = document.getElementById('contact-message')?.value || '';
      
      // Store original contents
      const originalText = btnSpan ? btnSpan.innerText : 'Send message';
      const originalIconClass = btnIcon ? btnIcon.className : 'fa-solid fa-paper-plane';
      
      // Update state to loading
      submitBtn.disabled = true;
      if (btnSpan) btnSpan.innerText = 'Sending to Vicky...';
      if (btnIcon) btnIcon.className = 'fa-solid fa-circle-notch fa-spin';
      
      // Send real email to Vicky's inbox via FormSubmit AJAX
      fetch("https://formsubmit.co/ajax/vickypatel19092002@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone,
          subject: subject,
          message: message,
          _subject: `🚀 New Project Inquiry from ${name}: ${subject}`,
          _template: "table"
        })
      })
      .then(response => response.json())
      .then(data => {
        showToast("✓ Thank you! Your inquiry was sent directly to Vicky's inbox.");
        contactForm.reset();
        
        submitBtn.disabled = false;
        if (btnSpan) btnSpan.innerText = 'Message Sent ✓';
        if (btnIcon) btnIcon.className = 'fa-solid fa-check';
        
        setTimeout(() => {
          if (btnSpan) btnSpan.innerText = originalText;
          if (btnIcon) btnIcon.className = originalIconClass;
        }, 4000);
      })
      .catch(error => {
        // Fallback mailto trigger
        showToast("✓ Opening your email client to send message to Vicky...");
        const messageInput = document.getElementById('contact-message')?.value?.trim();
        const mailBody = messageInput ? `Hi Vicky\n\n${messageInput}` : 'Hi Vicky';
        const mailSubject = subject && subject !== 'Portfolio Inquiry' ? subject : 'Hi Vicky';
        window.location.href = `mailto:vickypatel19092002@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
        
        submitBtn.disabled = false;
        if (btnSpan) btnSpan.innerText = originalText;
        if (btnIcon) btnIcon.className = originalIconClass;
      });
    });

    // WhatsApp Direct Send Button Handler
    const whatsappBtn = document.getElementById('btn-whatsapp-contact');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => {
        const messageInput = document.getElementById('contact-message')?.value?.trim();
        const text = messageInput ? `Hi Vicky\n\n${messageInput}` : 'Hi Vicky';
        const waUrl = `https://wa.me/917000117034?text=${encodeURIComponent(text)}`;
        window.open(waUrl, '_blank');
      });
    }
  }

  /* ==========================================================================
     6. Work Card Phone Sliders (Multi-Screen Navigation)
     ========================================================================== */
  const cardMediaElements = document.querySelectorAll('.work-card-media');

  cardMediaElements.forEach(media => {
    const slides = media.querySelectorAll('.card-phone-slide');
    const dots = media.querySelectorAll('.card-slider-dot');
    const prevBtn = media.querySelector('.card-slider-btn.prev');
    const nextBtn = media.querySelector('.card-slider-btn.next');
    let currentIndex = 0;

    if (slides.length <= 1) return;

    const showSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(currentIndex + 1);
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        showSlide(i);
      });
    });
  });

  /* ==========================================================================
     7. Card Mouse Spotlight Glow Effect (Linear/Vercel Aesthetic)
     ========================================================================== */
  const glowCards = document.querySelectorAll('.work-card, .skill-category-card, .why-hire-card, .exp-card-body, .skills-spec-sheet');
  
  glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ==========================================================================
     8. Work Category Filter Buttons
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.work-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

});

/* ==========================================================================
   8. Global 1-Click Copy & Toast Notification Utility
   ========================================================================== */
window.copyToClipboard = (text, label) => {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✓ Copied ${label} to clipboard!`);
  }).catch(() => {
    showToast(`✓ ${label}: ${text}`);
  });
};

function showToast(message) {
  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #38bdf8;"></i> ${message}`;
  toast.className = 'show';
  setTimeout(() => {
    toast.className = '';
  }, 2500);
}


