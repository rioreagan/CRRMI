/* ==========================================================================
   CRRMI Church Website Javascript
   Interactivity, Slider, Forms, and Scroll Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Header Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // 3. Testimonies Slider
  const slider = document.getElementById('testimoniesSlider');
  const slides = document.querySelectorAll('.testimony-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Activate selected slide and dot
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    let index = currentSlide + 1;
    if (index >= slides.length) {
      index = 0;
    }
    showSlide(index);
  }

  function prevSlide() {
    let index = currentSlide - 1;
    if (index < 0) {
      index = slides.length - 1;
    }
    showSlide(index);
  }

  // Event Listeners for Slider
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetSlideTimer();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetSlideTimer();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'));
      showSlide(index);
      resetSlideTimer();
    });
  });

  // Auto slide interval
  function startSlideTimer() {
    slideInterval = setInterval(nextSlide, 7000); // changes slide every 7 seconds
  }

  function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
  }

  // Initial call to start sliding
  if (slides.length > 0) {
    startSlideTimer();
  }

  // 4. Intersection Observer for Scroll Fade-In Animations
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Stop observing after animation triggers
      }
    });
  }, observerOptions);

  animateElements.forEach(element => {
    scrollObserver.observe(element);
  });

  // 5. Active Link Highlight on Scroll
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-menu .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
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

  // 6. Form Submission Interactivity
  const prayerForm = document.getElementById('prayerForm');
  const prayerFeedback = document.getElementById('prayerFeedback');

  prayerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get field values
    const name = document.getElementById('prayerName').value.trim();
    const phone = document.getElementById('prayerPhone').value.trim();
    const message = document.getElementById('prayerMsg').value.trim();

    if (name && phone && message) {
      // Simulate sending data (in production, this would make an API/Fetch call)
      prayerFeedback.classList.remove('hidden', 'error');
      prayerFeedback.classList.add('success');
      
      // Personalized prophetic response message
      prayerFeedback.innerHTML = `
        <strong>Thank you, ${name}.</strong> Your prayer request has been submitted to the altar.<br>
        Prophet Bwiire Kato and the CRRMI team are standing in agreement with you. Expect your testimony!
      `;

      // Clear the form
      prayerForm.reset();

      // Clear feedback message after 10 seconds
      setTimeout(() => {
        prayerFeedback.classList.add('hidden');
        prayerFeedback.innerHTML = '';
      }, 10000);
    }
  });

});
