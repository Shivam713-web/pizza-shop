// Menu Data
const menuItems = [
    // Pizza
    {
        id: 1,
        title: "Margherita Classic",
        category: "pizza",
        price: 299,
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Classic cheese and tomato sauce with basil."
    },
    {
        id: 2,
        title: "Farmhouse Special",
        category: "pizza",
        price: 399,
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Onion, capsicum, tomato, and grilled mushroom."
    },
    {
        id: 3,
        title: "Peppy Paneer",
        category: "pizza",
        price: 449,
        img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Spicy paneer, crisp capsicum and red paprika."
    },
    // Sides
    {
        id: 4,
        title: "Garlic Breadsticks",
        category: "sides",
        price: 129,
        img: "https://images.unsplash.com/photo-1573140247632-f84660f67627?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Baked to perfection with garlic butter."
    },
    {
        id: 5,
        title: "Cheesy Balls",
        category: "sides",
        price: 159,
        img: "https://images.unsplash.com/photo-1548340748-1d08fb0d80e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Crispy fried balls filled with molten cheese."
    },
    // Burgers
    {
        id: 6,
        title: "Veggie Supreme Burger",
        category: "burger",
        price: 149,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Loaded with fresh vegetables and special sauce."
    },
    {
        id: 7,
        title: "Crispy Chicken Burger",
        category: "burger",
        price: 199,
        img: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Juicy chicken patty with lettuce and mayo."
    },
    // Drinks
    {
        id: 8,
        title: "Chocolate Shake",
        category: "drinks",
        price: 149,
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Rich chocolate milk shake topped with cream."
    },
    {
        id: 9,
        title: "Iced Cola",
        category: "drinks",
        price: 60,
        img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Chilled carbonated soft drink."
    },
    {
        id: 10,
        title: "Strawberry Shake",
        category: "drinks",
        price: 139,
        img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Fresh strawberry milkshake."
    },
    {
        id: 11,
        title: "Mojito",
        category: "drinks",
        price: 99,
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Refreshing mint and lemon virgin mojito."
    },
    {
        id: 12,
        title: "Spicy Paneer Pizza",
        category: "pizza",
        price: 349,
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Paneer cubes with spicy paprika."
    },
    {
        id: 13,
        title: "Double Cheese Burger",
        category: "burger",
        price: 229,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        desc: "Two patties with double cheese slice."
    }
];

// Elements
const menuContainer = document.getElementById('menu-container');
const filterBtns = document.querySelectorAll('.tab-btn');
const cartCountEl = document.getElementById('cart-count');

// State
let cart = [];

// Initial Load
window.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(menuItems);
    loadTheme();
    loadFeedbacks();
});

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const icon = document.getElementById('theme-icon');
    if (document.body.classList.contains('light-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    }
}

function loadTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
        document.body.classList.add('light-mode');
        const icon = document.getElementById('theme-icon');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// Display Menus
function displayMenuItems(menuList) {
    let displayMenu = menuList.map((item) => {
        return `<article class="menu-item">
                    <img src="${item.img}" class="menu-img" alt="${item.title}">
                    <div class="menu-info">
                        <header>
                            <h3>${item.title}</h3>
                        </header>
                        <p class="menu-text">
                            ${item.desc}
                        </p>
                        <div class="price-row">
                            <span class="price">₹${item.price}</span>
                            <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
                        </div>
                    </div>
                </article>`;
    });
    displayMenu = displayMenu.join('');
    menuContainer.innerHTML = displayMenu;
}

// Filter Logic
filterBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const category = e.currentTarget.dataset.category;
        const menuCategory = menuItems.filter((menuItem) => {
            if (menuItem.category === category) {
                return menuItem;
            }
        });

        if (category === 'all') {
            displayMenuItems(menuItems);
        } else {
            displayMenuItems(menuCategory);
        }
    });
});

// ===== Cart Logic =====
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id: id, qty: 1 });
    }
    updateCartCount();
    renderCart();
    showToast('Item added to cart! 🛒');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = total;
}

function renderCart() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartFooterEl = document.getElementById('cart-footer');
    const cartTotalEl = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty!</p>';
        cartFooterEl.style.display = 'none';
        return;
    }

    let html = '';
    let totalPrice = 0;

    cart.forEach(cartItem => {
        const menuItem = menuItems.find(m => m.id === cartItem.id);
        if (!menuItem) return;
        const itemTotal = menuItem.price * cartItem.qty;
        totalPrice += itemTotal;

        html += `
            <div class="cart-item">
                <img src="${menuItem.img}" alt="${menuItem.title}">
                <div class="cart-item-info">
                    <h4>${menuItem.title}</h4>
                    <span class="cart-item-price">₹${menuItem.price} × ${cartItem.qty} = ₹${itemTotal}</span>
                </div>
                <div class="cart-item-controls">
                    <button onclick="changeQty(${cartItem.id}, -1)">−</button>
                    <span>${cartItem.qty}</span>
                    <button onclick="changeQty(${cartItem.id}, 1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart(${cartItem.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    });

    cartItemsEl.innerHTML = html;
    cartTotalEl.textContent = `₹${totalPrice}`;
    cartFooterEl.style.display = 'block';
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
}

function checkout() {
    if (cart.length === 0) return;

    // Build item details for the modal
    let detailsHtml = '';
    let totalPrice = 0;

    cart.forEach(cartItem => {
        const menuItem = menuItems.find(m => m.id === cartItem.id);
        if (!menuItem) return;
        const itemTotal = menuItem.price * cartItem.qty;
        totalPrice += itemTotal;
        detailsHtml += `
            <div class="modal-detail-item">
                <span class="item-name">${menuItem.title} × ${cartItem.qty}</span>
                <span class="item-price">₹${itemTotal}</span>
            </div>
        `;
    });

    detailsHtml += `
        <div class="modal-detail-total">
            <span class="total-label">Total</span>
            <span class="total-price">₹${totalPrice}</span>
        </div>
    `;

    document.getElementById('modal-details').innerHTML = detailsHtml;

    // Show modal
    document.getElementById('order-modal').classList.add('active');
    document.getElementById('modal-overlay').classList.add('active');

    // Clear cart
    cart = [];
    updateCartCount();
    renderCart();
    toggleCart();
}

function closeModal() {
    document.getElementById('order-modal').classList.remove('active');
    document.getElementById('modal-overlay').classList.remove('active');
}

function showToast(message) {
    // Remove any existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2000);
}

// Feedback Star Rating
const stars = document.querySelectorAll('.rating i');
let currentRating = 0;

stars.forEach(star => {
    star.addEventListener('click', () => {
        currentRating = star.dataset.rating;
        updateStars(currentRating);
    });
});

function updateStars(rating) {
    stars.forEach(star => {
        if (star.dataset.rating <= rating) {
            star.classList.remove('far'); // empty
            star.classList.add('fas'); // filled
            star.classList.add('active');
        } else {
            star.classList.remove('fas');
            star.classList.remove('active');
            star.classList.add('far');
        }
    });
}

// Form Submission & Feedback Persistence
const feedbackList = document.getElementById('feedback-list');

// Load saved feedbacks on page load
function loadFeedbacks() {
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    feedbacks.forEach(fb => renderFeedbackCard(fb));
}

function renderFeedbackCard(fb) {
    const starsHtml = '★'.repeat(fb.rating) + '☆'.repeat(5 - fb.rating);
    const card = document.createElement('div');
    card.className = 'feedback-card';
    card.innerHTML = `
        <div class="feedback-card-header">
            <span class="feedback-card-name">${fb.name}</span>
            <span class="feedback-card-stars">${starsHtml}</span>
        </div>
        <p class="feedback-card-message">"${fb.message}"</p>
    `;
    feedbackList.prepend(card);
}

function saveFeedback(fb) {
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    feedbacks.push(fb);
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
}

document.getElementById('feedback-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;

    if (currentRating === 0) {
        showToast('⚠️ Please provide a rating!');
        return;
    }

    const fb = { name, message, rating: parseInt(currentRating) };
    saveFeedback(fb);
    renderFeedbackCard(fb);

    showToast('Thank you for your feedback! ⭐');

    // Reset form
    e.target.reset();
    updateStars(0);
    currentRating = 0;
});
