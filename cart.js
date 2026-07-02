// Utility to get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Utility to save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(item) {
    const cart = getCart();
    const existing = cart.find(i => i.name === item.name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({...item, qty: 1});
    }
    saveCart(cart);
    updateCartCount();
}

// Update cart icon count
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = count;
}

// Remove item from cart by name
function removeFromCart(name) {
    let cart = getCart();
    cart = cart.filter(item => item.name !== name);
    saveCart(cart);
    updateCartCount();
    showCart();
}

// Show cart modal with items and remove buttons (event delegation)
function showCart() {
    const cart = getCart();
    let html = '';
    if (cart.length === 0) {
        html = '<p>Your cart is empty.</p>';
    } else {
        html = '<ul class="list-group">' + cart.map(item =>
            `<li class="list-group-item d-flex justify-content-between align-items-center">
                <span>${item.name} (${item.qty})</span>
                <span>
                  ₹${item.price * item.qty}
                  <button class="btn btn-sm btn-danger ms-2 remove-cart-item" data-name="${item.name}">Remove</button>
                </span>
            </li>`
        ).join('') + '</ul>';
    }
    const modalBody = document.getElementById('cartModalBody');
    modalBody.innerHTML = html;
}

// Event delegation for remove buttons
document.addEventListener('DOMContentLoaded', function() {
    // Attach to all Add to Cart buttons
    document.querySelectorAll('.btn-warning').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = btn.closest('.card');
            const name = card.querySelector('.card-title').textContent;
            const price = parseInt(card.querySelector('.price-tag').textContent.replace(/[^\d]/g, ''));
            addToCart({ name, price });
        });
    });
    // Cart icon click
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            showCart();
            var modal = new bootstrap.Modal(document.getElementById('cartModal'));
            modal.show();
        });
    }
    // Use event delegation for remove buttons
    document.body.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-cart-item')) {
            const name = e.target.getAttribute('data-name');
            removeFromCart(name);
        }
    });
    updateCartCount();
});

document.addEventListener('DOMContentLoaded', function() {
    // Attach to all Add to Cart buttons
    document.querySelectorAll('.btn-warning').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = btn.closest('.card');
            const name = card.querySelector('.card-title').textContent;
            const price = parseInt(card.querySelector('.price-tag').textContent.replace(/[^\d]/g, ''));
            addToCart({ name, price });
        });
    });
    // Cart icon click
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            showCart();
            var modal = new bootstrap.Modal(document.getElementById('cartModal'));
            modal.show();
        });
    }
    updateCartCount();
});
