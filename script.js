document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Check for saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileBtn && mobileMenu) {
        const menuIcon = mobileBtn.querySelector('i');

        function toggleMenu() {
            mobileMenu.classList.toggle('active');
            // Toggle icon between menu and x
            if (mobileMenu.classList.contains('active')) {
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons(); // Re-initialize the icon
        }

        mobileBtn.addEventListener('click', toggleMenu);

        // Close menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenu.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // 2. Navbar Background on Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Set Current Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Reveal Animations on Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.category-card, .info-item, .chill-content, .glass-card, .delivery-card');
    
    // Initial state
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // =========================================
    // Cart Logic
    // =========================================
    let cart = JSON.parse(localStorage.getItem('kunji_cart')) || [];

    const openCartBtns = document.querySelectorAll('#open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    function saveCart() {
        localStorage.setItem('kunji_cart', JSON.stringify(cart));
    }

    function toggleCart() {
        if (cartOverlay && cartDrawer) {
            cartOverlay.classList.toggle('active');
            cartDrawer.classList.toggle('active');
        }
    }

    if (openCartBtns.length) {
        openCartBtns.forEach(btn => btn.addEventListener('click', toggleCart));
    }
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        if (!cartBadge || !cartItemsContainer || !cartTotalPrice) return;

        // Update badge
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;

        // Update items list
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
            cartTotalPrice.textContent = 'KES 0';
            if(checkoutBtn) checkoutBtn.style.opacity = '0.5';
            if(checkoutBtn) checkoutBtn.style.pointerEvents = 'none';
            return;
        }

        if(checkoutBtn) checkoutBtn.style.opacity = '1';
        if(checkoutBtn) checkoutBtn.style.pointerEvents = 'auto';

        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItemHTML = `
                <div class="cart-item">
                    <div class="cart-item-img"></div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">KES ${item.price.toLocaleString()}</div>
                        <div class="cart-item-actions">
                            <div class="quantity-controls">
                                <button class="qty-btn minus-btn" data-index="${index}">
                                    <i data-lucide="minus" style="width: 16px; height: 16px;"></i>
                                </button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn plus-btn" data-index="${index}">
                                    <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
                                </button>
                            </div>
                            <button class="remove-item-btn" data-index="${index}">
                                <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i> Remove
                            </button>
                        </div>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        cartTotalPrice.textContent = 'KES ' + total.toLocaleString();
        lucide.createIcons();
        attachCartEvents();
    }

    function attachCartEvents() {
        document.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                } else {
                    cart.splice(index, 1);
                }
                saveCart();
                updateCartUI();
            });
        });

        document.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                cart[index].quantity++;
                saveCart();
                updateCartUI();
            });
        });

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                cart.splice(index, 1);
                saveCart();
                updateCartUI();
            });
        });
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.currentTarget.dataset.name;
            const price = parseInt(e.currentTarget.dataset.price);

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            saveCart();
            updateCartUI();
            
            // Show toast or open cart
            toggleCart();
        });
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            let message = "Hello Kunji Liquors, I would like to place an order:%0A%0A";
            let total = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                message += `- ${item.quantity}x ${item.name} (KES ${itemTotal.toLocaleString()})%0A`;
            });

            message += `%0A*Total: KES ${total.toLocaleString()}*%0A%0APlease let me know the delivery details.`;
            
            window.open(`https://wa.me/254741722339?text=${message}`, '_blank');
        });
    }

    // =========================================
    // Admin Mode Logic
    // =========================================
    let isAdmin = sessionStorage.getItem('kunji_admin') === 'true';
    let updatedPrices = {};

    function enableAdminMode() {
        isAdmin = true;
        sessionStorage.setItem('kunji_admin', 'true');
        
        // Add floating Export button
        let exportBtn = document.getElementById('admin-export-btn');
        if (!exportBtn) {
            exportBtn = document.createElement('button');
            exportBtn.id = 'admin-export-btn';
            exportBtn.innerHTML = '<i data-lucide="download"></i> Save & Export Prices';
            exportBtn.className = 'btn btn-outline';
            exportBtn.style.position = 'fixed';
            exportBtn.style.bottom = '20px';
            exportBtn.style.left = '20px';
            exportBtn.style.zIndex = '9999';
            exportBtn.style.backgroundColor = 'var(--accent-color)';
            exportBtn.style.color = 'var(--bg-dark)';
            exportBtn.style.border = 'none';
            exportBtn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.5)';
            document.body.appendChild(exportBtn);
            
            exportBtn.addEventListener('click', () => {
                if (Object.keys(updatedPrices).length === 0) {
                    alert("No prices have been changed.");
                    return;
                }
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(updatedPrices, null, 2));
                const downloadAnchorNode = document.createElement('a');
                downloadAnchorNode.setAttribute("href", dataStr);
                downloadAnchorNode.setAttribute("download", "updated_prices.json");
                document.body.appendChild(downloadAnchorNode);
                downloadAnchorNode.click();
                downloadAnchorNode.remove();
            });
            if (window.lucide) lucide.createIcons();
        }

        // Make prices editable
        document.querySelectorAll('.product-card').forEach(card => {
            const priceEl = card.querySelector('.cart-item-price');
            const nameEl = card.querySelector('h3');
            const btnEl = card.querySelector('.add-to-cart-btn');
            
            if (priceEl && nameEl && btnEl) {
                // Add visual indicator
                priceEl.style.border = '1px dashed var(--accent-color)';
                priceEl.style.padding = '4px';
                priceEl.style.borderRadius = '4px';
                priceEl.style.cursor = 'text';
                priceEl.setAttribute('contenteditable', 'true');
                priceEl.title = "Admin: Click to edit price";

                priceEl.addEventListener('blur', (e) => {
                    const newText = e.target.innerText;
                    // Extract number from "KES 6,999"
                    const numStr = newText.replace(/[^\d]/g, '');
                    if (numStr) {
                        const newPrice = parseInt(numStr, 10);
                        const productName = nameEl.innerText.trim();
                        updatedPrices[productName] = newPrice;
                        btnEl.setAttribute('data-price', newPrice);
                        // Reformat it to look nice
                        e.target.innerText = `KES ${newPrice.toLocaleString()}`;
                    }
                });
                
                // Prevent cart add when clicking inside contenteditable
                priceEl.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        priceEl.blur();
                    }
                });
            }
        });
        
        console.log("Admin mode enabled.");
    }

    // Check on load
    if (isAdmin) {
        enableAdminMode();
    }

    // Hidden trigger (Ctrl+Shift+A)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            if (!isAdmin) {
                const pwd = prompt("Enter Admin Password:");
                if (pwd === "kunji2026") {
                    enableAdminMode();
                    alert("Admin mode activated. You can now click on prices to edit them.");
                } else if (pwd !== null) {
                    alert("Incorrect password.");
                }
            } else {
                // Toggle off
                isAdmin = false;
                sessionStorage.removeItem('kunji_admin');
                document.getElementById('admin-export-btn')?.remove();
                document.querySelectorAll('.cart-item-price').forEach(el => {
                    el.style.border = 'none';
                    el.style.padding = '0';
                    el.removeAttribute('contenteditable');
                    el.title = "";
                });
                alert("Admin mode deactivated.");
            }
        }
    });

    // =========================================
    // Sorting Logic
    // =========================================
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        const grid = document.querySelector('.categories-grid');
        if (grid) {
            const cards = Array.from(grid.querySelectorAll('.product-card'));
            
            // Store original order
            const originalOrder = [...cards];

            sortSelect.addEventListener('change', (e) => {
                const value = e.target.value;
                let sortedCards = [];

                if (value === 'default') {
                    sortedCards = [...originalOrder];
                } else {
                    sortedCards = [...cards].sort((a, b) => {
                        const btnA = a.querySelector('.add-to-cart-btn');
                        const btnB = b.querySelector('.add-to-cart-btn');
                        const priceA = btnA ? parseInt(btnA.dataset.price, 10) : 0;
                        const priceB = btnB ? parseInt(btnB.dataset.price, 10) : 0;
                        const nameElA = a.querySelector('h3');
                        const nameElB = b.querySelector('h3');
                        const nameA = nameElA ? nameElA.innerText.trim().toLowerCase() : '';
                        const nameB = nameElB ? nameElB.innerText.trim().toLowerCase() : '';

                        if (value === 'price-asc') {
                            return priceA - priceB;
                        } else if (value === 'price-desc') {
                            return priceB - priceA;
                        } else if (value === 'name-asc') {
                            return nameA.localeCompare(nameB);
                        } else if (value === 'name-desc') {
                            return nameB.localeCompare(nameA);
                        }
                        return 0;
                    });
                }

                // Empty grid and append sorted cards
                grid.innerHTML = '';
                sortedCards.forEach(card => {
                    grid.appendChild(card);
                    // Make them instantly visible so they don't stay hidden if already observed
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            });
        }
    }

    // Initialize UI on load
    updateCartUI();
});
