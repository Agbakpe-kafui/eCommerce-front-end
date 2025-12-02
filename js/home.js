// Home page specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    setupEventListeners();
});

// Load featured products
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;

    // Get first 4 products as featured
    const featuredProducts = sampleProducts.slice(0, 4);

    featuredGrid.innerHTML = featuredProducts
        .map(product => createProductCard(product))
        .join('');

    // Add event listeners to all "Add to Cart" buttons
    attachAddToCartListeners();
}

// Attach event listeners to "Add to Cart" buttons
function attachAddToCartListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            const product = sampleProducts.find(p => p.id === productId);

            if (product) {
                cart.add(product);
            }
        });
    });
}

// Setup other event listeners
function setupEventListeners() {
    // Search functionality
    const searchButton = document.querySelector('.search-bar button');
    const searchInput = document.querySelector('.search-bar input');

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `pages/catalogue.html?search=${encodeURIComponent(query)}`;
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing with: ${email}`);
            e.target.reset();
        });
    }
}
