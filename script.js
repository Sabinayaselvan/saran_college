// ============================================
//  Mobile Navigation Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  // Mobile menu toggle
  mobileBtn.addEventListener('click', () => {
    const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('open');
  });

  // For mobile: allow tapping parent items to open nested submenus
  document.querySelectorAll('.has-sub > a').forEach(anchor => {
    anchor.addEventListener('click', function (ev) {
      const parent = anchor.parentElement;
      if (window.innerWidth <= 900) {
        ev.preventDefault();
        parent.classList.toggle('open');
      }
    });
  });

  // Optional: open external links in a new tab
  document.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.startsWith('http') && !href.includes(location.hostname)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  });
});

// ============================================
//  Testimonial Slider
// ============================================

// Select all testimonial items
let testimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial-slider .testimonial');

// Show a specific testimonial
function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.remove('active');
    if (i === index) t.classList.add('active');
  });
}

// Go to the next testimonial
function nextTestimonial() {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}

// Go to the previous testimonial (optional button support)
function prevTestimonial() {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(testimonialIndex);
}

// Auto-slide every 4 seconds
setInterval(nextTestimonial, 4000);

// Initialize first testimonial
showTestimonial(testimonialIndex);
// =================== IMAGE SLIDER ===================
const slides = document.querySelector('.slides');
const prevImgBtn = document.querySelector('.img-prev'); // renamed for uniqueness
const nextImgBtn = document.querySelector('.img-next'); // renamed for uniqueness
const slideImages = document.querySelectorAll('.slides img');

let imgIndex = 0;

function showSlide(n) {
  if (n >= slideImages.length) imgIndex = 0;
  else if (n < 0) imgIndex = slideImages.length - 1;
  else imgIndex = n;

  slides.style.transform = `translateX(-${imgIndex * 100}%)`;
}

if (prevImgBtn && nextImgBtn) {
  prevImgBtn.addEventListener('click', () => showSlide(imgIndex - 1));
  nextImgBtn.addEventListener('click', () => showSlide(imgIndex + 1));
}

// Auto-slide every 4 seconds
setInterval(() => showSlide(imgIndex + 1), 4000);

// Initialize first slide
showSlide(imgIndex);

// =================== EVENT SLIDER ===================
const eventTrack = document.querySelector('.event-track');
const prevEventBtn = document.querySelector('.event-prev'); // unique name
const nextEventBtn = document.querySelector('.event-next'); // unique name

let eventIndex = 0;

function showEventSlide(n) {
  const totalEvents = document.querySelectorAll('.event').length;
  if (n >= totalEvents) eventIndex = 0;
  else if (n < 0) eventIndex = totalEvents - 1;
  else eventIndex = n;

  eventTrack.style.transform = `translateX(-${eventIndex * 320}px)`; // 300px width + 20px gap
}

if (prevEventBtn && nextEventBtn) {
  prevEventBtn.addEventListener('click', () => showEventSlide(eventIndex - 1));
  nextEventBtn.addEventListener('click', () => showEventSlide(eventIndex + 1));
}

// Auto-slide for events
setInterval(() => showEventSlide(eventIndex + 1), 5000);

// Initialize first event slide
showEventSlide(eventIndex);


