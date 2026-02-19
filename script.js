// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');
const imageInput = document.getElementById('imageInput');
const galleryGrid = document.getElementById('galleryGrid');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Gallery - Load images from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGalleryImages();
});

// Image Upload Functionality
imageInput.addEventListener('change', function(event) {
    const files = event.target.files;
    
    if (files.length > 0) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    // Get existing images from localStorage
                    let images = JSON.parse(localStorage.getItem('fegusGallery')) || [];
                    
                    // Add new image
                    images.push({
                        src: e.target.result,
                        name: file.name.replace(/\.[^/.]+$/, "")
                    });
                    
                    // Save to localStorage
                    localStorage.setItem('fegusGallery', JSON.stringify(images));
                    
                    // Add to gallery
                    addImageToGallery(e.target.result, file.name.replace(/\.[^/.]+$/, ""));
                };
                
                reader.readAsDataURL(file);
            }
        });
        
        // Reset input
        this.value = '';
        
        // Show success message
        showNotification('Images uploaded successfully!', 'success');
    }
});

// Add image to gallery DOM
function addImageToGallery(src, name) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML = `
        <img src="${src}" alt="${name}">
        <div class="gallery-overlay">
            <h4>${name}</h4>
        </div>
    `;
    galleryGrid.appendChild(galleryItem);
}

// Load images from localStorage
function loadGalleryImages() {
    const images = JSON.parse(localStorage.getItem('fegusGallery')) || [];
    
    images.forEach(image => {
        addImageToGallery(image.src, image.name);
    });
}

// Clear Gallery Function
function clearGallery() {
    if (confirm('Are you sure you want to clear all uploaded images? This cannot be undone.')) {
        // Clear localStorage
        localStorage.removeItem('fegusGallery');
        
        // Remove uploaded images from DOM (keep default images)
        const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
        galleryItems.forEach((item, index) => {
            // Only remove images that were uploaded (we'll check by looking at the src)
            const img = item.querySelector('img');
            if (img.src.startsWith('data:')) {
                item.remove();
            }
        });
        
        showNotification('Gallery cleared successfully!', 'success');
    }
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll reveal animation
window.addEventListener('scroll', reveal);

function reveal() {
    const reveals = document.querySelectorAll('.service-card, .review-card, .about-text, .about-stats');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize reveal for cards
document.querySelectorAll('.service-card, .review-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
});

// Run reveal on load
setTimeout(reveal, 100);

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.top = '0';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > 80) {
        // Scrolling down
        header.style.top = '-100px';
    } else {
        // Scrolling up
        header.style.top = '0';
    }
    
    lastScroll = currentScroll;
});
