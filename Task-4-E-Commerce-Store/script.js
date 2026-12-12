
// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const productCount = document.getElementById("productCount");

const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const cartSubtotal = document.getElementById("cartSubtotal");
const cartTax = document.getElementById("cartTax");
const cartShipping = document.getElementById("cartShipping");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const orderNumber = document.getElementById("orderNumber");

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ==========================================
// 2. VARIABLES
// ==========================================

let products = [];
let selectedCategory = "all";

// Load saved cart from LocalStorage
let cart = [];

try {
    const savedCart = JSON.parse(localStorage.getItem("shopEaseCart"));

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            Number.isInteger(item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}


// ==========================================
// 3. FORMAT PRICE
// ==========================================

function formatPrice(price) {
    return "$" + Number(price).toFixed(2);
}


// ==========================================
// 4. ESCAPE PRODUCT TEXT
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// ==========================================
// 5. FETCH PRODUCTS FROM API
// ==========================================

async function fetchProducts() {

    productsGrid.innerHTML =
        '<p class="loading-message">Loading products...</p>';

    productCount.textContent = "Loading products...";

    try {

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch products.");
        }

        products = await response.json();

        displayProducts(products);
        updateCart();

    } catch (error) {

        console.error("Product loading error:", error);

        productsGrid.innerHTML = `
            <div class="no-products">
                <h3>Unable to load products</h3>
                <p>Please check your internet connection.</p>
                <button class="shop-btn" id="retryBtn">
                    Try Again
                </button>
            </div>
        `;

        productCount.textContent = "Products unavailable";

    }
}


// ==========================================
// 6. DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    productsGrid.innerHTML = "";

    productCount.textContent =
        `${productList.length} Products Found`;

    if (productList.length === 0) {

        productsGrid.innerHTML = `
            <p class="no-products">
                No products found. Try another search.
            </p>
        `;

        return;
    }

    productList.forEach(product => {

        const badge =
            product.rating.rate >= 4.5
                ? "Top Rated"
                : "Popular";

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <div class="product-image-container">

                <span class="product-badge">
                    ${badge}
                </span>

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.title)}"
                    class="product-image"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${escapeHTML(product.category)}
                </p>

                <h3 class="product-title">
                    ${escapeHTML(product.title)}
                </h3>

                <p class="product-rating">
                    ★★★★★
                    <span>
                        ${Number(product.rating.rate).toFixed(1)}
                        (${product.rating.count} reviews)
                    </span>
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart-btn"
                        data-product-id="${product.id}"
                    >
                        + Add
                    </button>

                </div>

            </div>
        `;

        productsGrid.appendChild(card);

    });

}


// ==========================================
// 7. SEARCH PRODUCTS
// ==========================================

function searchProducts() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.title.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}

searchInput.addEventListener("input", searchProducts);


// ==========================================
// 8. CATEGORY FILTER
// ==========================================

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        searchProducts();

    });

});


// ==========================================
// 9. SAVE CART TO LOCALSTORAGE
// ==========================================

function saveCart() {

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );

}


// ==========================================
// 10. ADD TO CART
// ==========================================

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveCart();
    updateCart();

}


// ==========================================
// 11. REMOVE FROM CART
// ==========================================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();
    updateCart();

}


// ==========================================
// 12. UPDATE PRODUCT QUANTITY
// ==========================================

function updateQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

    } else {

        saveCart();
        updateCart();

    }

}


// ==========================================
// 13. CALCULATE CART TOTAL
// ==========================================

function calculateTotal() {

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    const tax = subtotal * 0.10;

    // Free shipping for orders of $100 or more
    const shipping =
        subtotal === 0 || subtotal >= 100
            ? 0
            : 7.99;

    const total = subtotal + tax + shipping;

    return {
        subtotal,
        tax,
        shipping,
        total
    };

}


// ==========================================
// 14. UPDATE CART DISPLAY
// ==========================================

function updateCart() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

    } else {

        cart.forEach(item => {

            const cartItem = document.createElement("div");

            cartItem.classList.add("cart-item");

            cartItem.innerHTML = `

                <img
                    src="${escapeHTML(item.image)}"
                    alt="${escapeHTML(item.title)}"
                >

                <div class="cart-item-info">

                    <h4>${escapeHTML(item.title)}</h4>

                    <p>
                        ${formatPrice(item.price)}
                    </p>

                    <div class="quantity-controls">

                        <button
                            data-action="decrease"
                            data-id="${item.id}"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="increase"
                            data-id="${item.id}"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                    <button
                        class="remove-item"
                        data-action="remove"
                        data-id="${item.id}"
                    >
                        Remove
                    </button>

                </div>

            `;

            cartItemsContainer.appendChild(cartItem);

        });

    }

    // Update navbar cart badge
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    // Calculate prices
    const totals = calculateTotal();

    cartSubtotal.textContent =
        formatPrice(totals.subtotal);

    cartTax.textContent =
        formatPrice(totals.tax);

    cartShipping.textContent =
        formatPrice(totals.shipping);

    cartTotal.textContent =
        formatPrice(totals.total);

    // Enable checkout only when cart has products
    checkoutBtn.disabled = cart.length === 0;

}


// ==========================================
// 15. CART BUTTON ACTIONS
// ==========================================

productsGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart-btn");

    if (button) {

        const productId = Number(button.dataset.productId);

        addToCart(productId);

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "+ Add";
        }, 1000);

    }

});

cartItemsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "increase") {
        updateQuantity(productId, 1);
    }

    if (action === "decrease") {
        updateQuantity(productId, -1);
    }

    if (action === "remove") {
        removeFromCart(productId);
    }

});


// ==========================================
// 16. OPEN AND CLOSE CART DRAWER
// ==========================================

function openCart() {

    cartDrawer.classList.add("open");
    cartOverlay.classList.add("show");

}

function closeCart() {

    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("show");

}

openCartBtn.addEventListener("click", openCart);

closeCartBtn.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// ==========================================
// 17. CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) return;

    const generatedOrderNumber =
        "SE" + Date.now().toString().slice(-8);

    orderNumber.textContent =
        "Order ID: " + generatedOrderNumber;

    closeCart();

    checkoutModal.classList.add("show");

    // Clear cart after simulated order confirmation
    cart = [];

    saveCart();
    updateCart();

}

checkoutBtn.addEventListener("click", checkout);


// ==========================================
// 18. CLOSE CHECKOUT MODAL
// ==========================================

function closeCheckoutModal() {

    checkoutModal.classList.remove("show");

}

closeModalBtn.addEventListener(
    "click",
    closeCheckoutModal
);

continueShoppingBtn.addEventListener(
    "click",
    closeCheckoutModal
);

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }

});


// ==========================================
// 19. RETRY PRODUCT LOADING
// ==========================================

productsGrid.addEventListener("click", function(event) {

    if (event.target.id === "retryBtn") {
        fetchProducts();
    }

});


// ==========================================
// 20. START THE APPLICATION
// ==========================================

fetchProducts();
