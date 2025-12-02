// Checkout page specific JavaScript

let currentStep = 1;
let shippingData = {};
let paymentData = {};

document.addEventListener('DOMContentLoaded', () => {
    loadCartItems();
    calculateTotals();
    setupEventListeners();
    updateProgressIndicator();
});

// Load cart items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    if (cart.items.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.items.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                📦
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-quantity">Quantity: ${item.quantity}</div>
                <div class="cart-item-price">${formatCurrency(item.price * item.quantity)}</div>
            </div>
        </div>
    `).join('');
}

// Calculate totals
function calculateTotals() {
    const subtotal = cart.getTotal();
    const shipping = subtotal > 0 ? 10.00 : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('shipping').textContent = formatCurrency(shipping);
    document.getElementById('tax').textContent = formatCurrency(tax);
    document.getElementById('total').textContent = formatCurrency(total);
}

// Update progress indicator
function updateProgressIndicator() {
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Show section
function showSection(sectionId) {
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.add('hidden');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
}

// Validate form
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--danger-color)';
        } else {
            input.style.borderColor = 'var(--border-color)';
        }
    });

    if (!isValid) {
        cart.showNotification('Please fill in all required fields');
    }

    return isValid;
}

// Collect form data
function collectFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};

    const formData = new FormData(form);
    const data = {};

    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    return data;
}

// Setup event listeners
function setupEventListeners() {
    // Continue to Payment
    const continuePaymentBtn = document.getElementById('continue-payment');
    if (continuePaymentBtn) {
        continuePaymentBtn.addEventListener('click', () => {
            if (validateForm('shipping-form')) {
                shippingData = collectFormData('shipping-form');
                currentStep = 2;
                updateProgressIndicator();
                showSection('payment-section');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Back to Shipping
    const backShippingBtn = document.getElementById('back-shipping');
    if (backShippingBtn) {
        backShippingBtn.addEventListener('click', () => {
            currentStep = 1;
            updateProgressIndicator();
            showSection('shipping-section');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Continue to Review
    const continueReviewBtn = document.getElementById('continue-review');
    if (continueReviewBtn) {
        continueReviewBtn.addEventListener('click', () => {
            if (validateForm('payment-form')) {
                paymentData = collectFormData('payment-form');
                currentStep = 3;
                updateProgressIndicator();
                displayReview();
                showSection('review-section');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Back to Payment
    const backPaymentBtn = document.getElementById('back-payment');
    if (backPaymentBtn) {
        backPaymentBtn.addEventListener('click', () => {
            currentStep = 2;
            updateProgressIndicator();
            showSection('payment-section');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Place Order
    const placeOrderBtn = document.getElementById('place-order');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', () => {
            placeOrder();
        });
    }

    // Same as shipping address checkbox
    const sameAddressCheckbox = document.getElementById('same-address');
    const billingAddressDiv = document.getElementById('billing-address');

    if (sameAddressCheckbox && billingAddressDiv) {
        sameAddressCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                billingAddressDiv.classList.add('hidden');
            } else {
                billingAddressDiv.classList.remove('hidden');
            }
        });
    }

    // Card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\//g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }

    // CVV input limit
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.slice(0, 3);
        });
    }
}

// Display review information
function displayReview() {
    const reviewShipping = document.getElementById('review-shipping');
    const reviewPayment = document.getElementById('review-payment');

    if (reviewShipping) {
        reviewShipping.innerHTML = `
            <p><strong>${shippingData.firstName} ${shippingData.lastName}</strong></p>
            <p>${shippingData.address}</p>
            <p>${shippingData.city}, ${shippingData.state} ${shippingData.zip}</p>
            <p>${shippingData.country}</p>
            <p>Email: ${shippingData.email}</p>
            <p>Phone: ${shippingData.phone}</p>
        `;
    }

    if (reviewPayment) {
        const cardNumber = paymentData.cardNumber || '';
        const lastFour = cardNumber.slice(-4);
        reviewPayment.innerHTML = `
            <p>Card ending in ****${lastFour}</p>
            <p>Name: ${paymentData.cardName}</p>
        `;
    }
}

// Place order
function placeOrder() {
    // Simulate order processing
    currentStep = 4;
    updateProgressIndicator();

    // Show success message
    const checkoutMain = document.querySelector('.checkout-main .container');
    if (checkoutMain) {
        checkoutMain.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
                <h1>Order Confirmed!</h1>
                <p style="font-size: 1.25rem; color: var(--text-light); margin: 1rem 0;">
                    Thank you for your purchase!
                </p>
                <p style="margin-bottom: 2rem;">
                    Order confirmation has been sent to ${shippingData.email}
                </p>
                <a href="../index.html" style="display: inline-block; padding: 1rem 2rem; background-color: var(--primary-color); color: white; text-decoration: none; border-radius: 4px; font-weight: 600;">
                    Continue Shopping
                </a>
            </div>
        `;
    }

    // Clear cart
    cart.clear();
}
