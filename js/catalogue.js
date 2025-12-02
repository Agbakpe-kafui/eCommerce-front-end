// Catalogue page specific JavaScript

let currentProducts = [...sampleProducts];
let currentFilters = {
    categories: [],
    brands: [],
    maxPrice: 1000,
    minRating: 0,
    search: ''
};
let currentSort = 'popularity';

document.addEventListener('DOMContentLoaded', () => {
    initializePage();
    loadProducts();
    setupEventListeners();
});

// Initialize page with URL parameters
function initializePage() {
    const urlParams = new URLSearchParams(window.location.search);

    // Handle category from URL
    const category = urlParams.get('category');
    if (category) {
        currentFilters.categories = [category];
        const checkbox = document.querySelector(`input[name="category"][value="${category}"]`);
        if (checkbox) checkbox.checked = true;
    }

    // Handle search query
    const search = urlParams.get('search');
    if (search) {
        currentFilters.search = search;
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) searchInput.value = search;
    }
}

// Load and display products
function loadProducts() {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;

    // Filter products
    let filteredProducts = filterProducts(currentProducts);

    // Sort products
    filteredProducts = sortProducts(filteredProducts);

    // Display products
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p>No products found matching your criteria.</p>';
        return;
    }

    productGrid.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join('');

    // Attach event listeners
    attachAddToCartListeners();
}

// Filter products based on current filters
function filterProducts(products) {
    return products.filter(product => {
        // Category filter
        if (currentFilters.categories.length > 0 &&
            !currentFilters.categories.includes(product.category)) {
            return false;
        }

        // Brand filter
        if (currentFilters.brands.length > 0 &&
            !currentFilters.brands.includes(product.brand)) {
            return false;
        }

        // Price filter
        if (product.price > currentFilters.maxPrice) {
            return false;
        }

        // Rating filter
        if (product.rating < currentFilters.minRating) {
            return false;
        }

        // Search filter
        if (currentFilters.search &&
            !product.title.toLowerCase().includes(currentFilters.search.toLowerCase())) {
            return false;
        }

        return true;
    });
}

// Sort products
function sortProducts(products) {
    const sorted = [...products];

    switch (currentSort) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sorted.sort((a, b) => b.id - a.id);
            break;
        case 'popularity':
        default:
            // Keep default order
            break;
    }

    return sorted;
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

// Setup event listeners
function setupEventListeners() {
    // Price range slider
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            priceValue.textContent = e.target.value;
        });
    }

    // Category checkboxes
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateFiltersFromUI);
    });

    // Brand checkboxes
    const brandCheckboxes = document.querySelectorAll('input[name="brand"]');
    brandCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateFiltersFromUI);
    });

    // Rating radio buttons
    const ratingRadios = document.querySelectorAll('input[name="rating"]');
    ratingRadios.forEach(radio => {
        radio.addEventListener('change', updateFiltersFromUI);
    });

    // Apply filters button
    const applyBtn = document.querySelector('.apply-filters');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            updateFiltersFromUI();
            loadProducts();
        });
    }

    // Clear filters button
    const clearBtn = document.querySelector('.clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearFilters);
    }

    // Sort dropdown
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            loadProducts();
        });
    }

    // Search functionality
    const searchButton = document.querySelector('.search-bar button');
    const searchInput = document.querySelector('.search-bar input');

    if (searchButton && searchInput) {
        searchButton.addEventListener('click', () => {
            currentFilters.search = searchInput.value.trim();
            loadProducts();
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }

    // Pagination
    const pageButtons = document.querySelectorAll('.page-num');
    pageButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            pageButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            // In a real app, you would load the appropriate page here
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Update filters from UI
function updateFiltersFromUI() {
    // Get selected categories
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    currentFilters.categories = Array.from(categoryCheckboxes).map(cb => cb.value);

    // Get selected brands
    const brandCheckboxes = document.querySelectorAll('input[name="brand"]:checked');
    currentFilters.brands = Array.from(brandCheckboxes).map(cb => cb.value);

    // Get price range
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        currentFilters.maxPrice = parseFloat(priceRange.value);
    }

    // Get rating filter
    const selectedRating = document.querySelector('input[name="rating"]:checked');
    currentFilters.minRating = selectedRating ? parseFloat(selectedRating.value) : 0;
}

// Clear all filters
function clearFilters() {
    // Reset filters object
    currentFilters = {
        categories: [],
        brands: [],
        maxPrice: 1000,
        minRating: 0,
        search: ''
    };

    // Reset UI
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[type="radio"]').forEach(radio => radio.checked = false);

    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    if (priceRange && priceValue) {
        priceRange.value = 1000;
        priceValue.textContent = '1000';
    }

    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) searchInput.value = '';

    // Reload products
    loadProducts();
}
