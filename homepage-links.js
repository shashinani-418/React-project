// homepage-links.js
// This script links nav and footer items to their respective pages

document.addEventListener('DOMContentLoaded', function() {
  // Map keywords to page filenames
  const pageMap = {
    'vegetable': 'vegetables.html',
    'fruit': 'fruits.html',
    'meat': 'meat.html',
    'millet': 'millets.html',
    'dairy': 'dairy.html',
    'product': 'products.html',
    'shop': 'shop.html',
    'about': 'about.html',
    'career': 'career.html',
    'faq': 'faq.html',
    'return': 'return.html',
    'refund': 'refund.html',
    'track': 'track.html',
    'privacy': 'privacy.html',
    'terms': 'terms.html',
    'policy': 'policy.html',
    'help': 'help.html',
    'cart': 'cart.html',
    'wishlist': 'wishlist.html',
    'login': 'login.html',
    'signup': 'signup.html',
    'order': 'order.html',
    'registration':'registration.html'
  };

  // Select all anchor tags in nav, footer, and shop sections
  const links = document.querySelectorAll('a');
  links.forEach(link => {
    const text = link.textContent.toLowerCase();
    for (const key in pageMap) {
      if (text.includes(key)) {
        link.setAttribute('href', pageMap[key]);
        break;
      }
    }
  });
});
