const menuData = [
    {
        id: 1,
        name: "Grilled Fish",
        description: "Fresh catch of the day, perfectly grilled with traditional Sri Lankan spices and served with coconut sambol",
        price: 1800,
        category: "seafood",
        image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80",
        badge: "Chef's Special",
        rating: 4.9
    },
    {
        id: 2,
        name: "Fish Platter",
        description: "A grand feast featuring grilled fish, prawn curry, fish cutlets, and fried calamari with rice",
        price: 2500,
        category: "seafood",
        image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600&q=80",
        badge: "Large Portions",
        rating: 4.8
    },
    {
        id: 3,
        name: "Prawn Curry",
        description: "Succulent prawns simmered in a rich coconut milk curry with curry leaves and green chilies",
        price: 1600,
        category: "seafood",
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&q=80",
        badge: "",
        rating: 4.7
    },
    {
        id: 4,
        name: "Chicken Rice & Curry",
        description: "Tender chicken cooked in aromatic spices with fluffy basmati rice, dhal, and sambols",
        price: 1200,
        category: "curry",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
        badge: "Popular",
        rating: 4.9
    },
    {
        id: 5,
        name: "Vegetable Rice & Curry",
        description: "Assorted fresh vegetables in a light coconut curry, served with rice and traditional accompaniments",
        price: 900,
        category: "curry",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
        badge: "Vegetarian",
        rating: 4.8
    },
    {
        id: 6,
        name: "Deviled Chicken",
        description: "Spicy stir-fried chicken with bell peppers, onions, and a tangy tomato sauce",
        price: 1100,
        category: "curry",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80",
        badge: "Spicy",
        rating: 4.7
    },
    {
        id: 7,
        name: "Watermelon Juice",
        description: "Freshly blended watermelon with a hint of lime — the perfect refreshment for beachside dining",
        price: 350,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
        badge: "Refreshing",
        rating: 4.9
    },
    {
        id: 8,
        name: "Mango Lassi",
        description: "Creamy yogurt blended with ripe Sri Lankan mangoes and a touch of cardamom",
        price: 400,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&q=80",
        badge: "",
        rating: 4.8
    },
    {
        id: 9,
        name: "Fresh King Coconut",
        description: "A natural, refreshing coconut water directly from the tree — served ice cold",
        price: 250,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?w=600&q=80",
        badge: "Natural",
        rating: 4.9
    },
    {
        id: 10,
        name: "Vegetable Noodles",
        description: "Stir-fried rice noodles with fresh vegetables, egg, and a savory sauce",
        price: 800,
        category: "light",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80",
        badge: "Quick Bite",
        rating: 4.6
    },
    {
        id: 11,
        name: "Fruit Plate",
        description: "Assorted seasonal tropical fruits including papaya, pineapple, mango, and banana",
        price: 600,
        category: "light",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80",
        badge: "Healthy",
        rating: 4.7
    },
    {
        id: 12,
        name: "String Hoppers & Curry",
        description: "Traditional steamed rice noodles served with coconut dhal, pol sambol, and curry",
        price: 700,
        category: "light",
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80",
        badge: "Traditional",
        rating: 4.8
    }
];

document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMenu();
    initGallery();
    initScrollAnimations();
    initSmoothScroll();
});

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

function initMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const menuTabs = document.querySelectorAll('.menu-tab');

    function renderMenu(category = 'all') {
        menuGrid.innerHTML = '';

        const filteredItems = category === 'all'
            ? menuData
            : menuData.filter(item => item.category === category);

        filteredItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.style.animationDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <div class="menu-card-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
                </div>
                <div class="menu-card-content">
                    <h3 class="menu-card-title">${item.name}</h3>
                    <p class="menu-card-desc">${item.description}</p>
                    <div class="menu-card-footer">
                        <span class="menu-card-price">Rs ${item.price.toLocaleString()}</span>
                        <div class="menu-card-rating">
                            <i class="fas fa-star"></i>
                            <span>${item.rating}</span>
                        </div>
                    </div>
                </div>
            `;

            menuGrid.appendChild(card);
        });
    }

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            menuTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            renderMenu(this.dataset.category);
        });
    });

    renderMenu();
}

function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const imgSrc = img.src.replace('w=600', 'w=1200').replace('w=800', 'w=1600');
            lightboxImg.src = imgSrc;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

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
}

window.addEventListener('scroll', updateActiveNavLink);
