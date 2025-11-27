
const categories = [
    { id: 1, name: "Vegetables", icon: "🥬" },
    { id: 2, name: "Fruits", icon: "🍎" },
    { id: 3, name: "Dairy", icon: "🥛" },
    { id: 4, name: "Bakery", icon: "🍞" },
    { id: 5, name: "Beverages", icon: "🥤" },
    { id: 6, name: "Snacks", icon: "🍿" },
    { id: 7, name: "Chocolates", icon: "🍫" },
    { id: 8, name: "Personal Care", icon: "🧴" },
    { id: 9, name: "Household", icon: "🧹" }
];

const allProducts = [
    { id: 2, name: "Fresh Spinach", weight: "500g", price: 30, icon: "🥬", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400", category: "Vegetables" },
    { id: 3, name: "Carrots", weight: "500g", price: 25, icon: "🥕", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400", category: "Vegetables" },
    { id: 4, name: "Bananas", weight: "1 dozen", price: 60, icon: "🍌", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400", category: "Fruits" },
    { id: 5, name: "Apple", weight: "1 kg", price: 100, icon: "🍎", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400", category: "Fruits" },
    { id: 6, name: "Mango", weight: "1 kg", price: 80, icon: "🥭", image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400", category: "Fruits" },
    { id: 7, name: "Fresh Milk", weight: "1 L", price: 60, icon: "🥛", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400", category: "Dairy" },
    { id: 8, name: "Yogurt", weight: "400g", price: 45, icon: "🥛", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400", category: "Dairy" },
    { id: 9, name: "Cheese", weight: "200g", price: 120, icon: "🧀", image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400", category: "Dairy" },
    { id: 10, name: "Whole Wheat Bread", weight: "400g", price: 35, icon: "🍞", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400", category: "Bakery" },
    { id: 11, name: "Cookies", weight: "300g", price: 80, icon: "🍪", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400", category: "Bakery" },
    { id: 12, name: "Coke", weight: "750ml", price: 20, icon: "🥤", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400", category: "Beverages" },
    { id: 15, name: "Fanta", weight: "750ml", price: 20, icon: "🥤", image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400", category: "Beverages" },
    { id: 17, name: "Lays Blue", weight: "52g", price: 20, icon: "🔵", image: "https://5.imimg.com/data5/SELLER/Default/2022/7/MT/CN/UO/122190343/lays-blue-20-10pc--1000x1000.jpg", category: "Snacks" },
    { id: 18, name: "Lays Green", weight: "52g", price: 20, icon: "🟢", image: "https://www.lays.com/sites/lays.com/files//styles/product_thumbnail/public/2020-11/sour-cream.jpg?itok=uNfw9k9G", category: "Snacks" },
    { id: 19, name: "Lays Orange", weight: "52g", price: 20, icon: "🟠", image: "https://www.tastyrewards.com/sites/default/files/2025-04/Lays_Packshot_Hot%20_n_%20Sweet%20Chilli_984x983.jpg", category: "Snacks" },
    { id: 20, name: "Kurkure Green", weight: "60g", price: 20, icon: "🟢", image: "https://www.bbassets.com/media/uploads/p/l/40068080_3-kurkure-namkeen-green-chutney-rajasthani-style.jpg", category: "Snacks" },
    { id: 21, name: "Kurkure Orange", weight: "60g", price: 20, icon: "🟠", image: "https://www.bbassets.com/media/uploads/p/l/102761_18-kurkure-namkeen-masala-munch.jpg", category: "Snacks" },
    { id: 22, name: "Bingo Mad Angles", weight: "60g", price: 20, icon: "🔺", image: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400", category: "Snacks" },
    { id: 23, name: "Dairy Milk", weight: "55g", price: 20, icon: "🍫", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400", category: "Chocolates" },
    { id: 24, name: "KitKat", weight: "37g", price: 20, icon: "🍫", image: "https://www.nestle.com/sites/default/files/styles/image_overlap_banner_480_270/public/kitkat-overlap.jpg.webp?itok=Cn6oYfGz", category: "Chocolates" },
    { id: 26, name: "Hand Sanitizer", weight: "500ml", price: 99, icon: "🧴", image: "https://www.quickpantry.in/cdn/shop/products/dettol-instant-hand-sanitizer-original-quick-pantry-1.jpg?v=1710538783", category: "Personal Care" },
    { id: 27, name: "Detergent", weight: "1 kg", price: 180, icon: "🧼", image: "https://images.ctfassets.net/xsotn7jngs35/PxrKhLuZ4s97jkkjDIcK0/d7a2116378c63584af422bd6c45415c2/cadce0066540467c9d10b2c9159a64ca?w=3840&q=95&fm=webp", category: "Household" }
];

let cart = [];
let selectedCategory = null;
let searchQuery = "";

const categoriesGrid = document.getElementById('categoriesGrid');
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const cartBadge = document.getElementById('cartBadge');
const productsTitle = document.getElementById('productsTitle');
const clearFilterBtn = document.getElementById('clearFilterBtn');
const noProducts = document.getElementById('noProducts');
const themeToggle = document.getElementById('themeToggle');
const cartButton = document.getElementById('cartButton');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartBody = document.getElementById('cartBody');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const subtotalEl = document.getElementById('subtotal');
const deliveryFeeEl = document.getElementById('deliveryFee');
const totalEl = document.getElementById('total');

function init() {
    renderCategories();
    renderProducts();
    setupEventListeners();
    loadTheme();
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function renderCategories() {
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.name}">
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
        </div>
    `).join('');
}

function renderProducts() {
    const filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = !selectedCategory || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (selectedCategory) {
        productsTitle.textContent = `${selectedCategory} Products`;
        clearFilterBtn.style.display = 'block';
    } else if (searchQuery) {
        productsTitle.textContent = 'Search Results';
        clearFilterBtn.style.display = 'none';
        
    } else {
        productsTitle.textContent = 'All Products';
        clearFilterBtn.style.display = 'none';
    }

    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noProducts.style.display = 'block';
    } else {
        productsGrid.style.display = 'grid';
        noProducts.style.display = 'none';
        
        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                    <div class="product-icon-fallback" style="display:none;">${product.icon}</div>
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-weight">${product.weight}</div>
                    <div class="product-footer">
                        <div class="product-price">₹${product.price}</div>
                        <button class="add-btn" data-product-id="${product.id}">Add</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function setupEventListeners() {
    themeToggle.addEventListener('click', toggleTheme);

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    categoriesGrid.addEventListener('click', (e) => {
        const categoryCard = e.target.closest('.category-card');
        if (categoryCard) {
            const category = categoryCard.dataset.category;
            
            if (selectedCategory === category) {
                selectedCategory = null;
                categoryCard.classList.remove('active');
            } else {
                document.querySelectorAll('.category-card').forEach(card => {
                    card.classList.remove('active');
                });
                
                selectedCategory = category;
                categoryCard.classList.add('active');
            }
            
            renderProducts();
        }
    });

    clearFilterBtn.addEventListener('click', () => {
        selectedCategory = null;
        document.querySelectorAll('.category-card').forEach(card => {
            card.classList.remove('active');
        });
        renderProducts();
    });

    productsGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-btn')) {
            const productId = parseInt(e.target.dataset.productId);
            addToCart(productId);
        }
    });

    cartButton.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    cartOverlay.addEventListener('click', closeCartModal);
    
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            updateCartBadge();
            renderCart();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = 'billing.html';
    });

    cartBody.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        
        if (e.target.classList.contains('qty-increase')) {
            updateQuantity(productId, 1);
        } else if (e.target.classList.contains('qty-decrease')) {
            updateQuantity(productId, -1);
        } else if (e.target.classList.contains('remove-item')) {
            removeFromCart(productId);
        }
    });
}

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartBadge();
    
    const btn = document.querySelector(`[data-product-id="${productId}"]`);
    btn.textContent = 'Added!';
    btn.style.background = '#4caf50';
    
    setTimeout(() => {
        btn.textContent = 'Add';
        btn.style.background = '';
    }, 1000);
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    if (totalItems > 0) {
        cartBadge.style.display = 'block';
    } else {
        cartBadge.style.display = 'none';
    }
}

function openCart() {
    cartModal.classList.add('active');
    renderCart();
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderCart() {
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <div class="empty-cart-text">Your cart is empty</div>
            </div>
        `;
        checkoutBtn.disabled = true;
        updateCartSummary();
        return;
    }

    checkoutBtn.disabled = false;
    
    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image-container">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <div class="cart-icon-fallback" style="display:none;">${item.icon}</div>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-weight">${item.weight}</div>
                <div class="cart-item-footer">
                    <div class="cart-item-price">₹${item.price * item.quantity}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn qty-decrease" data-product-id="${item.id}">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn qty-increase" data-product-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-item" data-product-id="${item.id}">Remove</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = cart.length > 0 ? 20 : 0;
    const total = subtotal + deliveryFee;

    subtotalEl.textContent = `₹${subtotal}`;
    deliveryFeeEl.textContent = `₹${deliveryFee}`;
    totalEl.textContent = `₹${total}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartBadge();
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    renderCart();
}

document.addEventListener('DOMContentLoaded', init);
