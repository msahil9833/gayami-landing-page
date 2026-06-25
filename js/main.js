// ========================================
// GAYAMI - Exact Data from Excel Sheet
// Products, About, Impact, Artisan Story
// ========================================

// EXACT Product Data from Excel
const products = [
    {
        id: 1,
        name: "EcoWeave Laptop Tote",
        category: "tote",
        categoryLabel: "Tote Bag",
        code: "GYPL-LB-001",
        price: 1550,
        originalPrice: 1850,
        discount: "-16%",
        desc: "Crafted from upcycled waste plastic and handwoven by skilled women artisans, the EcoWeave Laptop Tote represents a new life for discarded materials. Combining durability with contemporary design, it is ideal for work, travel, and everyday use. The bag offers a unique blend of sustainability, functionality, and style, making it a conscious choice for modern professionals. Every purchase supports circular design practices and contributes to creating livelihood opportunities for women artisans while reducing plastic waste.",
        badge: "BESTSELLER",
        image: "images/tote1.jpg"
    },
    {
        id: 2,
        name: "Revive Mini Sling (Red)",
        category: "sling",
        categoryLabel: "Sling Bag",
        code: "GYPL-SB-001",
        price: 600,
        originalPrice: 750,
        discount: "-20%",
        desc: "Crafted from upcycled waste plastic and handcrafted by women artisans, the Revive Mini Sling is a compact everyday companion designed for style and functionality. Lightweight, durable, and easy to carry, it is perfect for keeping essentials close while on the move. Its contemporary woven texture and sustainable craftsmanship make it a conscious fashion choice for modern lifestyles.",
        badge: "HOT",
        image: "images/crossbody1.jpg"
    },
    {
        id: 3,
        name: "Revive Mini Sling (Blue)",
        category: "sling",
        categoryLabel: "Sling Bag",
        code: "GYPL-SB-002",
        price: 600,
        originalPrice: 750,
        discount: "-20%",
        desc: "Crafted from upcycled waste plastic and handcrafted by women artisans, the Revive Mini Sling is a compact everyday companion designed for style and functionality. Lightweight, durable, and easy to carry, it is perfect for keeping essentials close while on the move. Its contemporary woven texture and sustainable craftsmanship make it a conscious fashion choice for modern lifestyles.",
        badge: null,
        image: "images/crossbody2.jpg"
    },
    {
        id: 4,
        name: "Renew Work Tote",
        category: "tote",
        categoryLabel: "Tote Bag",
        code: "GYPL-TB-001",
        price: 1450,
        originalPrice: 1750,
        discount: "-17%",
        desc: "Designed for modern professionals, the Renew Work Tote combines elegance, functionality, and sustainability. Crafted from upcycled waste plastic and handcrafted by women artisans, this spacious tote comfortably carries your laptop, documents, water bottle, and daily essentials. Its timeless silhouette, durable construction, and sophisticated woven texture make it perfect for work, travel, and everyday use. A statement piece that blends conscious living with contemporary style.",
        badge: "POPULAR",
        image: "images/tote2.jpg"
    },
    {
        id: 5,
        name: "Box Sling",
        category: "sling",
        categoryLabel: "Sling Bag",
        code: "GYPL-SB-003",
        price: 1350,
        originalPrice: 1600,
        discount: "-16%",
        desc: "A structured sling bag crafted from upcycled materials by women artisans. Compact yet spacious enough for daily essentials.",
        badge: "NEW",
        image: "images/crossbody3.jpg"
    },
    {
        id: 6,
        name: "Echo Journey Backpack",
        category: "backpack",
        categoryLabel: "Backpack",
        code: "GYPL-BP-001",
        price: 1370,
        originalPrice: 1650,
        discount: "-17%",
        desc: "Crafted from upcycled waste plastic and handcrafted by women artisans, the Terra Explorer Backpack is designed for everyday adventures and travel. Spacious, durable, and lightweight, it offers ample room for your essentials while maintaining a sleek and contemporary look. Whether you're commuting, exploring a new city, or heading out for a weekend getaway, this backpack combines functionality, comfort, and conscious design, allowing you to carry more while leaving a lighter footprint on the planet.",
        badge: "HOT",
        image: "images/backpack1.jpg"
    },
    {
        id: 7,
        name: "Revive Everyday Backpack",
        category: "backpack",
        categoryLabel: "Backpack",
        code: "GYP-BP-001",
        price: 1470,
        originalPrice: 1750,
        discount: "-16%",
        desc: "Crafted from upcycled paper bags and handcrafted by skilled women artisans, the Revive Everyday Backpack is designed for conscious individuals who appreciate both sustainability and premium craftsmanship. Featuring a clean silhouette, a front pocket for quick-access essentials, and a dedicated tablet compartment inside, it offers practicality without compromising on style. Lightweight, durable, and thoughtfully designed, it makes a meaningful gift for those who value eco-conscious living and timeless design.",
        badge: null,
        image: "images/backpack2.jpg"
    },
    {
        id: 8,
        name: "Nova Convertible Backpack",
        category: "backpack",
        categoryLabel: "Backpack",
        code: "GYP-BP-002",
        price: 1450,
        originalPrice: 1700,
        discount: "-15%",
        desc: "Crafted from upcycled materials and handcrafted by women artisans, the Nova Convertible Backpack is designed for versatility and everyday convenience. This compact bag effortlessly transforms from a backpack into a sling, adapting to your needs and style. Perfect for children and adults alike, it offers a lightweight and practical way to carry daily essentials. Its playful design, premium craftsmanship, and multifunctional use make it an ideal companion for travel, outings, and everyday adventures.",
        badge: "NEW",
        image: "images/backpack3.jpg"
    },
    {
        id: 9,
        name: "Indigo Echo Box Sling",
        category: "sling",
        categoryLabel: "Sling Bag",
        code: "GYP-SB-001",
        price: 1350,
        originalPrice: 1600,
        discount: "-16%",
        desc: "The Indigo Echo Box Sling is a refined blend of sustainability and timeless style. Crafted from upcycled paper and naturally dyed in indigo, this structured bag can be carried by its handle or worn as a sling for added versatility. Its compact yet spacious design comfortably holds everyday essentials, making it perfect for casual outings, travel, or special occasions. Handcrafted by women artisans, it is a statement piece for those who appreciate conscious luxury and distinctive craftsmanship.",
        badge: "PREMIUM",
        image: "images/clutch1.jpg"
    },
    {
        id: 10,
        name: "Nova Mini Purse",
        category: "purse",
        categoryLabel: "Hand Purse",
        code: "GYP-HP-001",
        price: 700,
        originalPrice: 850,
        discount: "-18%",
        desc: "The Nova Mini Purse is a compact and elegant accessory designed for those who prefer to travel light. Handcrafted by women artisans from upcycled materials, it offers just enough space for your phone, cards, cash, keys, and eyewear. Designed with versatility in mind, it can be carried as a chic handbag or worn as a sling using the detachable strap. Its timeless design, lightweight feel, and sustainable craftsmanship make it a perfect companion for everyday outings and special occasions.",
        badge: null,
        image: "images/clutch2.jpg"
    }
];

// Cart State with localStorage
let cart = [];

// Initialize
function init() {
    loadCart();
    renderCatalog();
    setupNavbar();
    setupFilters();
    setupScrollAnimations();
    setupMobileMenu();
    setupColorDots();
}

// Load Cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('gayamiCart');
    if (saved) {
        try { cart = JSON.parse(saved); } catch(e) { cart = []; }
    }
    updateCartUI();
}

// Save Cart to localStorage
function saveCart() {
    localStorage.setItem('gayamiCart', JSON.stringify(cart));
}

// Render Catalog Grid
function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    grid.innerHTML = products.map((product, index) => `
        <div class="catalog-item" data-category="${product.category}" data-name="${product.name.toLowerCase()}" style="animation-delay: ${index * 50}ms">
            <div class="catalog-card">
                <div class="catalog-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='images/tote1.jpg'">
                    <div class="catalog-overlay">
                        <button class="overlay-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-bag"></i> Add to Bag
                        </button>
                        <button class="overlay-btn wishlist" onclick="toggleWishlist(this)">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                    ${product.badge ? `<span class="catalog-badge ${product.badge === 'HOT' ? 'hot' : ''}">${product.badge}</span>` : ''}
                </div>
                <div class="catalog-info">
                    <p class="catalog-category">${product.categoryLabel}</p>
                    <h3 class="catalog-name">${product.name}</h3>
                    <p class="catalog-code">${product.code}</p>
                    <p class="catalog-desc">${product.desc}</p>
                    <div class="catalog-price">
                        <span class="price-current">Rs.${product.price.toLocaleString()}/-</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Functionality
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            const items = document.querySelectorAll('.catalog-item');

            items.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// Search Functionality
function toggleSearch() {
    const overlay = document.getElementById('searchOverlay');
    overlay.classList.toggle('open');
    if (overlay.classList.contains('open')) {
        setTimeout(() => document.getElementById('searchInput').focus(), 300);
    }
}

function handleSearch() {
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    const term = input.value.toLowerCase().trim();

    if (!term) {
        results.innerHTML = '';
        return;
    }

    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.category.toLowerCase().includes(term) ||
        p.categoryLabel.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term)
    );

    if (filtered.length === 0) {
        results.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; padding: 20px;">No products found</p>';
        return;
    }

    results.innerHTML = filtered.map(p => `
        <div class="search-result-item" onclick="toggleSearch(); document.getElementById('products').scrollIntoView({behavior:'smooth'})">
            <img src="${p.image}" alt="${p.name}" onerror="this.src='images/tote1.jpg'">
            <div>
                <div style="font-weight: 600;">${p.name}</div>
                <div style="font-size: 13px; opacity: 0.7;">${p.code} - Rs.${p.price.toLocaleString()}/-</div>
            </div>
        </div>
    `).join('');
}

// Quick View Modal
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='images/tote1.jpg'">
        </div>
        <div class="modal-details">
            <p class="modal-category">${product.categoryLabel}</p>
            <h2>${product.name}</h2>
            <p class="modal-code">${product.code}</p>
            <div class="modal-price">Rs.${product.price.toLocaleString()}/-</div>
            <p class="modal-desc">${product.desc}</p>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                    <i class="fas fa-shopping-bag"></i> Add to Bag
                </button>
                <button class="btn btn-outline" onclick="toggleWishlist(this)">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('open');
    document.body.style.overflow = '';
}

// Navbar Scroll Effect
function setupNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile Menu
function setupMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-header, .catalog-item, .impact-card, .feature-box, .artisan-quote').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Color Dots
function setupColorDots() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('color-dot')) {
            const parent = e.target.parentElement;
            parent.querySelectorAll('.color-dot').forEach(dot => dot.classList.remove('active'));
            e.target.classList.add('active');
        }
    });
}

// Cart Functions
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ 
            id: product.id,
            name: product.name, 
            price: product.price, 
            quantity: 1,
            image: product.image,
            code: product.code
        });
    }

    saveCart();
    updateCartUI();
    showToast(`${product.name} added to bag!`);
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `Rs.${totalPrice.toLocaleString()}/-`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your bag is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='images/tote1.jpg'">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.code}</p>
                    <p>Rs.${item.price.toLocaleString()}/-</p>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// Wishlist Toggle
function toggleWishlist(btn) {
    const icon = btn.querySelector('i');
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.background = '#e74c3c';
        btn.style.color = '#fff';
        showToast('Added to wishlist!');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.background = '';
        btn.style.color = '';
    }
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Contact Form
function handleContactSubmit(e) {
    e.preventDefault();
    showToast('Message sent! We will get back to you soon.');
    e.target.reset();
}

// Close modal on overlay click
document.getElementById('quickViewModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('quickViewModal')) {
        closeQuickView();
    }
});

// Close search on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('searchOverlay').classList.remove('open');
        closeQuickView();
    }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Parallax effect on hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        const shapes = hero.querySelectorAll('.shape');
        shapes.forEach((shape, i) => {
            const speed = 0.1 + (i * 0.05);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});
