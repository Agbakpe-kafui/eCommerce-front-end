# eCommerce Site Structure

## Pages Overview

### 1. Main Page (Home)
**Route:** `/`

**Components:**
- Header/Navigation
  - Logo
  - Search bar
  - Shopping cart icon with item count
  - User account/login button
- Hero Section
  - Featured banner/carousel
  - Call-to-action buttons
- Featured Products
  - Product cards (image, title, price, "Add to Cart" button)
- Categories Section
  - Category cards/grid
- Footer
  - Links (About, Contact, Terms, Privacy)
  - Social media links
  - Newsletter signup

### 2. Catalogue Page
**Route:** `/catalogue` or `/products`

**Components:**
- Header/Navigation (same as main page)
- Filters Sidebar
  - Category filter
  - Price range filter
  - Brand/vendor filter
  - Rating filter
  - Sort options (price, popularity, newest)
- Product Grid
  - Product cards (image, title, price, rating, "Add to Cart" button)
  - Pagination or infinite scroll
- Breadcrumbs
  - Navigation trail (Home > Catalogue)
- Footer (same as main page)

### 3. Checkout Page
**Route:** `/checkout`

**Components:**
- Header/Navigation (simplified version)
- Order Summary
  - Cart items list (product image, name, quantity, price)
  - Subtotal
  - Tax calculation
  - Shipping cost
  - Total amount
- Shipping Information Form
  - Name
  - Address fields
  - Phone number
  - Email
- Payment Information Form
  - Card details
  - Billing address (option to use shipping address)
- Order Review Section
  - Final confirmation before purchase
- Place Order Button
- Progress Indicator
  - Steps: Cart > Shipping > Payment > Confirmation
- Footer (minimal version)
