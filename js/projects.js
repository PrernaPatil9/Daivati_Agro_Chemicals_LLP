// Project filtering functionality
document.addEventListener('DOMContentLoaded', function() {
  const categoryButtons = document.querySelectorAll('.category-btn');
  const projectItems = document.querySelectorAll('.project-item');

  categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      categoryButtons.forEach(btn => {
        btn.classList.remove('bg-green-600', 'text-white');
        btn.classList.add('bg-white', 'text-green-800', 'border', 'border-green-800');
      });

      // Add active class to clicked button
      this.classList.remove('bg-white', 'text-green-800', 'border', 'border-green-800');
      this.classList.add('bg-green-600', 'text-white');

      const category = this.getAttribute('data-category');

      // Filter projects
      projectItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category').includes(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});