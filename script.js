// Photo data
const photos = [
    {
        id: 1,
        title: 'Mountain Vista',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop'
    },
    {
        id: 2,
        title: 'Forest Path',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop'
    },
    {
        id: 3,
        title: 'Ocean Waves',
        category: 'nature',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop'
    },
    {
        id: 4,
        title: 'Portrait Study',
        category: 'portrait',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop'
    },
    {
        id: 5,
        title: 'City Lights',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop'
    },
    {
        id: 6,
        title: 'Urban Architecture',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop'
    },
    {
        id: 7,
        title: 'Sunset Portrait',
        category: 'portrait',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop'
    },
    {
        id: 8,
        title: 'Street Photography',
        category: 'urban',
        image: 'https://images.unsplash.com/photo-1514432324607-2e4c9ad629d9?w=500&h=500&fit=crop'
    },
    {
        id: 9,
        title: 'Natural Beauty',
        category: 'portrait',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=500&fit=crop'
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const closeBtn = document.querySelector('.close');
const notificationEl = document.getElementById('notification');
const contactForm = document.getElementById('contact-form');

let currentFilter = 'all';
let currentPhotoId = null;

// Initialize gallery
function initGallery() {
    renderPhotos(photos);
    setupEventListeners();
}

// Render photos to gallery
function renderPhotos(photosToRender) {
    galleryGrid.innerHTML = '';
    
    photosToRender.forEach(photo => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${photo.image}" alt="${photo.title}" loading="lazy">
            <div class="gallery-overlay">
                <button class="overlay-btn" onclick="openModal(${photo.id})">👁️ View</button>
                <button class="overlay-btn" onclick="downloadPhoto(${photo.id})">📥 Download</button>
                <button class="overlay-btn" onclick="sharePhoto(${photo.id})">📤 Share</button>
            </div>
            <div class="gallery-title">${photo.title}</div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

// Filter photos
function filterPhotos(category) {
    currentFilter = category;
    
    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter and render photos
    let filtered = photos;
    if (category !== 'all') {
        filtered = photos.filter(photo => photo.category === category);
    }
    renderPhotos(filtered);
}

// Setup event listeners
function setupEventListeners() {
    // Filter button clicks
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterPhotos(e.target.dataset.filter);
        });
    });
    
    // Modal close button
    closeBtn.addEventListener('click', closeModal);
    
    // Modal background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleContactForm();
        });
    }
}

// Open modal
function openModal(photoId) {
    currentPhotoId = photoId;
    const photo = photos.find(p => p.id === photoId);
    
    if (photo) {
        modalImage.src = photo.image;
        modalTitle.textContent = photo.title;
        modal.style.display = 'block';
    }
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    currentPhotoId = null;
}

// Download photo
function downloadPhoto(photoId) {
    const photo = photos.find(p => p.id === photoId);
    
    if (photo) {
        // Create a link element and trigger download
        const link = document.createElement('a');
        link.href = photo.image;
        link.download = `photo-${photo.id}-${photo.title.replace(/\s+/g, '-')}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('📥 Photo downloading...');
    }
}

// Share photo
function sharePhoto(photoId) {
    const photo = photos.find(p => p.id === photoId);
    
    if (photo) {
        const shareData = {
            title: 'Photo Hub',
            text: `Check out this beautiful photo: ${photo.title}`,
            url: window.location.href
        };
        
        // Try Web Share API first
        if (navigator.share) {
            navigator.share(shareData).catch(err => console.log('Share cancelled'));
        } else {
            // Fallback: Copy to clipboard
            const text = `Check out this photo: "${photo.title}" on Photo Hub`;
            navigator.clipboard.writeText(text).then(() => {
                showNotification('📋 Copied to clipboard!');
            }).catch(err => {
                showNotification('Share this photo: ' + shareData.text);
            });
        }
    }
}

// Show notification
function showNotification(message) {
    notificationEl.textContent = message;
    notificationEl.classList.add('show');
    
    setTimeout(() => {
        notificationEl.classList.remove('show');
    }, 3000);
}

// Handle contact form submission
function handleContactForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && message) {
        showNotification(`✅ Thank you ${name}! Your message has been received.`);
        contactForm.reset();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initGallery);