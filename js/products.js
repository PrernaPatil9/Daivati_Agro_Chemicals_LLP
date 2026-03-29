// Products functionality
document.addEventListener('DOMContentLoaded', function() {
  // Category filtering
  const categoryButtons = document.querySelectorAll('.product-category-btn');
  const productItems = document.querySelectorAll('.product-item');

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

      // Filter products
      productItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category').includes(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Inquiry modal
  const enquiryButtons = document.querySelectorAll('.enquire-btn');
  const inquiryModal = document.getElementById('inquiry-modal');
  const closeModal = document.getElementById('close-modal');
  const productNameInput = document.getElementById('product-name');
  const inquiryForm = document.getElementById('inquiry-form');

  enquiryButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productName = this.getAttribute('data-product');
      productNameInput.value = productName;
      inquiryModal.classList.remove('hidden');
    });
  });

  closeModal.addEventListener('click', function() {
    inquiryModal.classList.add('hidden');
  });

  // Close modal when clicking outside
  inquiryModal.addEventListener('click', function(e) {
    if (e.target === inquiryModal) {
      inquiryModal.classList.add('hidden');
    }
  });

  // Form submission
  inquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Here you would typically send the form data to a server
    alert('Thank you for your inquiry! We will contact you soon.');
    inquiryModal.classList.add('hidden');
    inquiryForm.reset();
  });
});