// SPA Navigation State Management
let currentPage = 'home';
const pages = {
  home: ['home'],
  about: ['about'],
  products: ['products'],
  gallery: ['gallery'],
  contact: ['contact']
};

// Navigation functionality
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

// SPA Navigation - Show only selected page
function showPage(pageName) {
  // Hide all page sections
  const allSections = document.querySelectorAll('.page-section');
  allSections.forEach(section => {
    section.classList.remove('active');
  });
  
  // Show sections for the selected page
  const sectionsToShow = document.querySelectorAll(`.page-section[data-page="${pageName}"], .page-section#${pageName}`);
  sectionsToShow.forEach(section => {
    section.classList.add('active');
  });
  
  // Update current page
  currentPage = pageName;
  
  // Update browser URL
  const newUrl = pageName === 'home' ? '/' : `#${pageName}`;
  history.pushState({ page: pageName }, '', newUrl);
  
  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${pageName}`) {
      link.classList.add('active');
    }
  });
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation link click handlers
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').replace('#', '');
    
    // Close mobile menu if open
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
    }
    
    // Show the selected page
    showPage(targetId);
  });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', (e) => {
  if (e.state && e.state.page) {
    showPage(e.state.page);
  } else {
    // Default to home if no state
    const hash = window.location.hash.replace('#', '');
    showPage(hash || 'home');
  }
});

// Initialize page on load
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  const initialPage = hash || 'home';
  showPage(initialPage);
});

// Note: Scroll-based active link updates removed for SPA navigation

// Product filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const productDetails = document.querySelectorAll('.product-detail');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter products
    productDetails.forEach(product => {
      const category = product.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        product.classList.remove('hidden');
      } else {
        product.classList.add('hidden');
      }
    });
    
    // Scroll to products section
    const productsSection = document.querySelector('.detailed-products');
    if (productsSection && filter !== 'all') {
      const headerOffset = 100;
      const elementPosition = productsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Gallery filter functionality
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.getAttribute('data-gallery');
    
    // Update active filter
    galleryFilters.forEach(f => f.classList.remove('active'));
    filter.classList.add('active');
    
    // Filter gallery items
    galleryItems.forEach(item => {
      const itemCategory = item.getAttribute('data-gallery-cat');
      
      if (category === 'all' || itemCategory === category) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Contact form functionality
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      company: document.getElementById('company').value,
      product: document.getElementById('product').value,
      message: document.getElementById('message').value
    };
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Simulate form submission
    console.log('Form submitted:', formData);
    
    // Hide form and show success message
    contactForm.classList.add('hidden');
    formSuccess.classList.remove('hidden');
    
    // Reset form after 5 seconds
    setTimeout(() => {
      contactForm.classList.remove('hidden');
      formSuccess.classList.add('hidden');
      contactForm.reset();
    }, 5000);
  });
}

// Add animation on scroll for elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe cards and sections
const animatedElements = document.querySelectorAll('.product-card, .feature-card, .value-card, .benefit-item, .testimonial-card, .gallery-item');
animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero-image');
  
  if (heroImage && scrolled < 800) {
    heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Initialize Leaflet Map
function initMap() {
  // Check if map container exists
  const mapContainer = document.getElementById('map');
  if (!mapContainer) return;
  
  // Create map centered on Bangalore coordinates
  const map = L.map('map').setView([12.9352, 77.6245], 15);
  
  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);
  
  // Add marker for company location
  const marker = L.marker([12.9352, 77.6245]).addTo(map);
  
  // Add popup to marker
  marker.bindPopup('<strong>Milestone Granite Exports</strong><br>No 42, Ground Floor, 3rd Cross<br>Kailash Nagar, Doddakalasandra Post<br>Bangalore 570062').openPopup();
}

// Initialize map when contact page is shown
const contactLink = document.querySelector('a[href="#contact"]');
if (contactLink) {
  contactLink.addEventListener('click', () => {
    setTimeout(initMap, 500); // Delay to ensure map container is visible
  });
}

// Also initialize on page load if on contact page
if (window.location.hash === '#contact') {
  setTimeout(initMap, 500);
}