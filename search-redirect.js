// search-redirect.js
// Redirects to the correct page when a keyword is entered in the search bar

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.querySelector('input[placeholder*="Search"]');
  if (!searchInput) return;

  // Map keywords to page filenames
  const pageMap = {
    'fruit': 'fruits.html',
    'vegetable': 'vegetables.html',
    'meat': 'meat.html',
    'millet': 'millets.html',
    'dairy': 'dairy.html',
    'dairy product': 'dairy.html',
    'dairy products': 'dairy.html',
  };

  function redirectToPage(query) {
    query = query.trim().toLowerCase();
    for (const key in pageMap) {
      if (query.includes(key)) {
        window.location.href = pageMap[key];
        return true;
      }
    }
    return false;
  }

  // Listen for Enter key
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      redirectToPage(searchInput.value);
    }
  });

  // Optional: Add a search icon click handler if present
  const searchIcon = document.querySelector('.bi-search');
  if (searchIcon) {
    searchIcon.style.cursor = 'pointer';
    searchIcon.addEventListener('click', function() {
      redirectToPage(searchInput.value);
    });
  }
});
