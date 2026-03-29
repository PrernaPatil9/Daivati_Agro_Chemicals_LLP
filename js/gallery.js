// Gallery functionality
document.addEventListener('DOMContentLoaded', function() {
  // Category filtering
  const categoryButtons = document.querySelectorAll('.gallery-category-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Update active button
      categoryButtons.forEach(btn => {
        btn.classList.remove('bg-green-600', 'text-white');
        btn.classList.add('bg-white', 'text-green-800', 'border', 'border-green-800');
      });

      this.classList.remove('bg-white', 'text-green-800', 'border', 'border-green-800');
      this.classList.add('bg-green-600', 'text-white');

      const category = this.getAttribute('data-category');

      // Filter gallery items
      galleryItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category').includes(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox functionality
  const lightboxModal = document.getElementById('lightbox-modal');
  const closeLightbox = document.getElementById('close-lightbox');
  const lightboxContent = document.getElementById('lightbox-content');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDescription = document.getElementById('lightbox-description');

  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      // In a real implementation, you would load the actual image here
      const category = this.getAttribute('data-category');
      const title = this.querySelector('p').textContent;
      
      lightboxTitle.textContent = title;
      lightboxDescription.textContent = `Category: ${category}`;
      
      // For demo purposes, we're using the same background color
      const bgColor = window.getComputedStyle(this.querySelector('div')).backgroundColor;
      lightboxContent.style.backgroundColor = bgColor;
      lightboxContent.innerHTML = `<i class="fas fa-image text-6xl text-gray-400"></i>`;
      
      lightboxModal.classList.remove('hidden');
    });
  });

  closeLightbox.addEventListener('click', function() {
    lightboxModal.classList.add('hidden');
  });

  // Close lightbox when clicking outside
  lightboxModal.addEventListener('click', function(e) {
    if (e.target === lightboxModal) {
      lightboxModal.classList.add('hidden');
    }
  });
});