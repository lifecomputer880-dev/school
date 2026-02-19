// script.js

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

function toggleMenu() {
  navMenu.classList.toggle('active');
  // optional: hamburger animation
}

hamburger.addEventListener('click', toggleMenu);

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Smooth scrolling with offset for sticky navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Gallery Modal
const modal = document.createElement('div'); // but we already have modal in HTML, better to select it
const modalElement = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

// Get all gallery items
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', function() {
    const fullSizeUrl = this.dataset.full; // from data-full attribute
    if (fullSizeUrl) {
      modalImg.src = fullSizeUrl;
      modalElement.style.display = 'flex';
    }
  });
});

// Close modal when clicking on X or outside image
closeModal.addEventListener('click', () => {
  modalElement.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modalElement) {
    modalElement.style.display = 'none';
  }
});

// Prospectus button alert (simulate download)
document.getElementById('prospectusBtn').addEventListener('click', () => {
  alert('Prospectus download would start here. (Demo)');
});

// Contact form submission alert
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for reaching out! We will respond shortly. (Demo)');
  e.target.reset();
});

// Close mobile menu on window resize if open (optional)
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove('active');
  }
});