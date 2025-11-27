let cart = JSON.parse(localStorage.getItem('cart')) || [];

const summaryItems = document.getElementById('summaryItems');
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryDelivery = document.getElementById('summaryDelivery');
const summaryTotal = document.getElementById('summaryTotal');
const cartBadge = document.getElementById('cartBadge');
const billingForm = document.getElementById('billingForm');
const themeToggle = document.getElementById('themeToggle');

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

function displaySummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? 'block' : 'none';

    if (cart.length === 0) {
        summaryItems.innerHTML = `
            <div class="empty-cart-message">
                <div class="icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        summarySubtotal.textContent = '₹0';
        summaryDelivery.textContent = '₹0';
        summaryTotal.textContent = '₹0';
        return;
    }

    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-image-container">
                <img src="${item.image}" alt="${item.name}" class="summary-item-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <div class="summary-icon-fallback" style="display:none; font-size: 2.5rem;">${item.icon}</div>
            </div>
            <div class="summary-item-details">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-meta">${item.weight} × ${item.quantity}</div>
            </div>
            <div class="summary-item-price">₹${item.price * item.quantity}</div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 20;
    const total = subtotal + deliveryFee;

    summarySubtotal.textContent = `₹${subtotal}`;
    summaryDelivery.textContent = `₹${deliveryFee}`;
    summaryTotal.textContent = `₹${total}`;
}

billingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Your cart is empty! Please add items before proceeding.');
        window.location.href = 'index.html';
        return;
    }

    const formData = new FormData(billingForm);
    const billingData = {};
    
    for (let [key, value] of formData.entries()) {
        billingData[key] = value;
    }

    localStorage.setItem('billingAddress', JSON.stringify(billingData));

    alert('✅ Address saved successfully!\n\nOrder Summary:\n' + 
          `Total: ${summaryTotal.textContent}\n` +
          `Items: ${cart.length} products\n\n` +
          'Order placed successfully! Thank you for shopping with groceryHome.');

    localStorage.removeItem('cart');
    window.location.href = 'index.html';
});

themeToggle.addEventListener('click', toggleTheme);

loadTheme();
displaySummary();
