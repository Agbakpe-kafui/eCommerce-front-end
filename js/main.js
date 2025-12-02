// Main JavaScript file - shared functionality across all pages

// Cart management
const cart = {
    items: JSON.parse(localStorage.getItem('cart')) || [],

    add(product) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }

        this.save();
        this.updateCartCount();
        this.showNotification('Product added to cart!');
    },

    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateCartCount();
    },

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.remove(productId);
            } else {
                this.save();
            }
        }
    },

    clear() {
        this.items = [];
        this.save();
        this.updateCartCount();
    },

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },

    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    },

    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },

    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        const count = this.getCount();
        cartCountElements.forEach(element => {
            element.textContent = count;
        });
    },

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #10b981;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Sample products data
const sampleProducts = [
    {
        id: 1,
        title: 'Wireless Headphones',
        price: 79.99,
        category: 'electronics',
        brand: 'brand1',
        rating: 4.5,
        image: 'headphones.jpg'
    },
    {
        id: 2,
        title: 'Smart Watch',
        price: 199.99,
        category: 'electronics',
        brand: 'brand2',
        rating: 4.8,
        image: 'watch.jpg'
    },
    {
        id: 3,
        title: 'Running Shoes',
        price: 89.99,
        category: 'sports',
        brand: 'brand3',
        rating: 4.6,
        image: 'shoes.jpg'
    },
    {
        id: 4,
        title: 'Yoga Mat',
        price: 29.99,
        category: 'sports',
        brand: 'brand1',
        rating: 4.3,
        image: 'yoga-mat.jpg'
    },
    {
        id: 5,
        title: 'Cotton T-Shirt',
        price: 24.99,
        category: 'clothing',
        brand: 'brand2',
        rating: 4.4,
        image: 't-shirt.jpg'
    },
    {
        id: 6,
        title: 'Denim Jeans',
        price: 59.99,
        category: 'clothing',
        brand: 'brand3',
        rating: 4.7,
        image: 'jeans.jpg'
    },
    {
        id: 7,
        title: 'Table Lamp',
        price: 39.99,
        category: 'home',
        brand: 'brand1',
        rating: 4.2,
        image: 'lamp.jpg'
    },
    {
        id: 8,
        title: 'Plant Pot',
        price: 19.99,
        category: 'home',
        brand: 'brand2',
        rating: 4.5,
        image: 'pot.jpg'
    }
];

// Create product card HTML
function createProductCard(product) {
    const stars = '⭐'.repeat(Math.floor(product.rating));

    return `
        <div class="product-card">
            <div class="product-image">
                <span>📦 ${product.title}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">${stars} (${product.rating})</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Format currency
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    cart.updateCartCount();
});

// Export for use in other files
window.cart = cart;
window.sampleProducts = sampleProducts;
window.createProductCard = createProductCard;
window.formatCurrency = formatCurrency;
