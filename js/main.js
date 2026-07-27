// ========================================
// GAYAMI - Exact Data from Excel Sheet
// Products, About, Impact, Artisan Story
// ========================================

// Product Data — each product maps to its real photo folder in /images.
// `images` is the gallery (first entry is the lead shot shown on the card);
// `image` mirrors images[0] for the cart, search results and quick view.
const products = [
    {
        id: 1,
        name: "EcoWeave Laptop Bag",
        category: "tote",
        categoryLabel: "Laptop Bag",
        code: "GYPL-LB-001",
        price: 1550,
        originalPrice: 1850,
        discount: "-16%",
        desc: "Crafted from upcycled waste plastic and handwoven by skilled women artisans, the EcoWeave Laptop Bag represents a new life for discarded materials. Combining durability with contemporary design, it is ideal for work, travel, and everyday use. The bag offers a unique blend of sustainability, functionality, and style, making it a conscious choice for modern professionals. Every purchase supports circular design practices and contributes to creating livelihood opportunities for women artisans while reducing plastic waste.",
        badge: "BESTSELLER",
        image: "images/Laptop%20bag/3.png",
        images: [
            "images/Laptop%20bag/3.png",
            "images/Laptop%20bag/4.png",
            "images/Laptop%20bag/5.png",
            "images/Laptop%20bag/2.jpg"
        ]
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
        image: "images/Small%20sling%20bag%20plastic/sling.png",
        images: [
            "images/Small%20sling%20bag%20plastic/sling.png",
            "images/Small%20sling%20bag%20plastic/Sling%20bag.png"
        ]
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
        image: "images/small%20sling%20bag%20plastic%20blue/1.png",
        images: [
            "images/small%20sling%20bag%20plastic%20blue/1.png",
            "images/small%20sling%20bag%20plastic%20blue/2.png",
            "images/small%20sling%20bag%20plastic%20blue/3.png"
        ]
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
        image: "images/Big%20tote%20bag/2.png",
        images: [
            "images/Big%20tote%20bag/2.png",
            "images/Big%20tote%20bag/1.png",
            "images/Big%20tote%20bag/3.png",
            "images/Big%20tote%20bag/4.png"
        ]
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
        desc: "A structured box sling handwoven from upcycled paper by women artisans. Carried by its top handle or worn crossbody with the detachable strap, it is compact yet spacious enough for your daily essentials — a versatile, conscious companion for outings and travel.",
        badge: "NEW",
        image: "images/Sling%20bag%20paper/1.png",
        images: [
            "images/Sling%20bag%20paper/1.png",
            "images/Sling%20bag%20paper/2.png",
            "images/Sling%20bag%20paper/3.png"
        ]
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
        desc: "Crafted from upcycled waste plastic and handcrafted by women artisans, the Echo Journey Backpack is designed for everyday adventures and travel. Spacious, durable, and lightweight, it offers ample room for your essentials while maintaining a sleek and contemporary look. Whether you're commuting, exploring a new city, or heading out for a weekend getaway, this backpack combines functionality, comfort, and conscious design, allowing you to carry more while leaving a lighter footprint on the planet.",
        badge: "HOT",
        image: "images/Bag%20pack/3.png",
        images: [
            "images/Bag%20pack/3.png",
            "images/Bag%20pack/4.png",
            "images/Bag%20pack/2.png",
            "images/Bag%20pack/1.jpg"
        ]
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
        desc: "Crafted from upcycled paper and handcrafted by skilled women artisans, the Revive Everyday Backpack is designed for conscious individuals who appreciate both sustainability and premium craftsmanship. Featuring a clean silhouette, a front pocket for quick-access essentials, and a dedicated inner compartment, it offers practicality without compromising on style. Lightweight, durable, and thoughtfully designed, it makes a meaningful gift for those who value eco-conscious living and timeless design.",
        badge: null,
        image: "images/Bag%20pack/7.png",
        images: [
            "images/Bag%20pack/7.png",
            "images/Bag%20pack/5.png",
            "images/Bag%20pack/6.png"
        ]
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
        image: "images/small%20back%20pack/1.png",
        images: [
            "images/small%20back%20pack/1.png",
            "images/small%20back%20pack/2.png",
            "images/small%20back%20pack/3.png"
        ]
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
        desc: "The Indigo Echo Box Sling is a refined blend of sustainability and timeless style. Crafted from upcycled newspaper and naturally dyed in indigo, this structured bag can be carried by its handle or worn as a sling for added versatility. Its compact yet spacious design comfortably holds everyday essentials, making it perfect for casual outings, travel, or special occasions. Handcrafted by women artisans, it is a statement piece for those who appreciate conscious luxury and distinctive craftsmanship.",
        badge: "PREMIUM",
        image: "images/Sling%20bag%20paper/Box%20sling.png",
        images: [
            "images/Sling%20bag%20paper/Box%20sling.png"
        ]
    },
    {
        id: 10,
        name: "Woven Wallet",
        category: "accessory",
        categoryLabel: "Accessory",
        code: "GYP-WL-001",
        price: 350,
        originalPrice: 450,
        discount: "-22%",
        desc: "Handwoven from upcycled newspaper by women artisans, the Woven Wallet is a slim, functional everyday essential that fits comfortably in your pocket without adding bulk. Every weave tells a story of sustainability and skilled craftsmanship — a conscious little companion for those who appreciate craftsmanship, sustainability, and timeless style.",
        badge: "NEW",
        image: "images/Wallet/Gayami%20Posts_20260720_222240_0000.png",
        images: [
            "images/Wallet/Gayami%20Posts_20260720_222240_0000.png"
        ]
    },
    {
        id: 11,
        name: "Passport & Card Holder",
        category: "accessory",
        categoryLabel: "Accessory",
        code: "GYP-PC-001",
        price: 550,
        originalPrice: 700,
        discount: "-21%",
        desc: "A thoughtfully designed travel companion, the Passport & Card Holder keeps your passport, cards, and cash neatly organised in one place. Handwoven from upcycled newspaper and finished with a durable snap closure, it blends practical organisation with conscious craftsmanship — the perfect sustainable pick for the mindful traveller.",
        badge: null,
        image: "images/Passport%20and%20card%20holder/1.png",
        images: [
            "images/Passport%20and%20card%20holder/1.png",
            "images/Passport%20and%20card%20holder/3.png",
            "images/Passport%20and%20card%20holder/2.png",
            "images/Passport%20and%20card%20holder/4.png"
        ]
    },
    {
        id: 12,
        name: "Journey Journal",
        category: "accessory",
        categoryLabel: "Accessory",
        code: "GYP-DY-001",
        price: 500,
        originalPrice: 650,
        discount: "-23%",
        desc: "Journal your journey with a diary wrapped in a handwoven upcycled newspaper cover, crafted by women artisans. Each cover is one of a kind, giving discarded paper a beautiful second life. Thoughtfully made and refillable-friendly, it is a meaningful gift for writers, dreamers, and anyone who values conscious, handcrafted design.",
        badge: "NEW",
        image: "images/diary/1.jpg",
        images: [
            "images/diary/1.jpg"
        ]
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
                        <button class="overlay-btn ghost" onclick="openQuickView(${product.id})">
                            <i class="far fa-eye"></i> Quick View
                        </button>
                        <button class="overlay-btn wishlist" onclick="toggleWishlist(this)">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                    ${product.badge ? `<span class="catalog-badge ${product.badge === 'HOT' ? 'hot' : ''}">${product.badge}</span>` : ''}
                </div>
                <div class="catalog-info">
                    <p class="catalog-category">${product.categoryLabel}</p>
                    <h3 class="catalog-name" onclick="openQuickView(${product.id})">${product.name}</h3>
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

    // Gallery: fall back to the single lead image if no images[] is present.
    const gallery = (product.images && product.images.length) ? product.images : [product.image];
    const thumbs = gallery.length > 1 ? `
        <div class="modal-thumbs">
            ${gallery.map((src, i) => `
                <button class="modal-thumb ${i === 0 ? 'active' : ''}" onclick="changeModalImage('${src}', this)">
                    <img src="${src}" alt="${product.name} view ${i + 1}" onerror="this.src='images/tote1.jpg'">
                </button>
            `).join('')}
        </div>` : '';

    const hasDiscount = product.originalPrice && product.originalPrice > product.price;

    body.innerHTML = `
        <div class="modal-gallery">
            <div class="modal-image">
                <img id="modalMainImg" src="${gallery[0]}" alt="${product.name}" onerror="this.src='images/tote1.jpg'">
            </div>
            ${thumbs}
        </div>
        <div class="modal-details">
            <p class="modal-category">${product.categoryLabel}</p>
            <h2>${product.name}</h2>
            <p class="modal-code">${product.code}</p>
            <div class="modal-price">
                Rs.${product.price.toLocaleString()}/-
                ${hasDiscount ? `<span class="modal-price-old">Rs.${product.originalPrice.toLocaleString()}/-</span><span class="modal-price-off">${product.discount}</span>` : ''}
            </div>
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

// Swap the main quick-view image when a thumbnail is clicked
function changeModalImage(src, thumbBtn) {
    const main = document.getElementById('modalMainImg');
    if (main) main.src = src;
    document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
    if (thumbBtn) thumbBtn.classList.add('active');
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
