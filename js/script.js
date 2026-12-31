
// =====================================
// LIVORA JAVASCRIPT
// =====================================


// Highlight the current page in the centered navigation.
document.querySelectorAll(".nav-main a").forEach(function(link) {
    let currentPage = window.location.pathname.split("/").pop() || "index.html";
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// =====================================
// HERO SLIDER
// =====================================

let slider = document.querySelector(".hero-slides");
let slides = document.querySelectorAll(".hero-slide");
let current = 1;
let moving = false;

function moveSlider() {
    if (slider) {
        slider.style.transform = "translateX(-" + current * 100 + "%)";
    }
}

function changeImage(step) {
    if (moving || !slider) return;

    moving = true;
    current += step;

    slider.style.transition = "transform 0.7s ease-in-out";
    moveSlider();
}

function nextImage() {
    changeImage(1);
}

function previousImage() {
    changeImage(-1);
}

if (slider && slides.length > 0) {

    slider.appendChild(slides[0].cloneNode(true));

    slider.insertBefore(
        slides[slides.length - 1].cloneNode(true),
        slides[0]
    );

    slider.style.transition = "none";
    moveSlider();

    slider.addEventListener("transitionend", function() {

        slider.style.transition = "none";

        if (current > slides.length) current = 1;
        if (current < 1) current = slides.length;

        moveSlider();
        moving = false;
    });
}


// =====================================
// PRODUCT LIST
// =====================================

let products = [

    // LIVING ROOM

    {
        name: "LIVORA Haven Sofa",
        category: "Living Room",
        price: 18500,
        image: "images/living-room/haven-sofa.png",
        description: "Relax in comfort with the LIVORA Haven Sofa. This modern three-seater features a welcoming design that makes it a great centerpiece for family gatherings and everyday relaxation."
    },
    {
        name: "LIVORA Elise Accent Chair",
        category: "Living Room",
        price: 7250,
        image: "images/living-room/elise-chair.png",
        description: "Add a touch of elegance to your living space with the Elise Accent Chair. Its stylish appearance makes it suitable for reading corners, bedrooms, or additional living room seating."
    },
    {
        name: "LIVORA Oak Coffee Table",
        category: "Living Room",
        price: 5800,
        image: "images/living-room/oak-coffee-table.png",
        description: "The Oak Coffee Table brings a natural and timeless look to your living room. Its practical tabletop provides space for drinks, books, decorations, and everyday essentials."
    },
    {
        name: "LIVORA Forma TV Console",
        category: "Living Room",
        price: 9500,
        image: "images/living-room/forma-tv-console.png",
        description: "Keep your entertainment area organized with the Forma TV Console. It offers a clean, modern appearance and convenient storage for media accessories and household items."
    },
    {
        name: "LIVORA Heritage Bookshelf",
        category: "Living Room",
        price: 8200,
        image: "images/living-room/heritage-bookshelf.png",
        description: "Display your favorite books and decorative pieces with the Heritage Bookshelf. Its organized shelving helps create a neat and welcoming living space."
    },
    {
        name: "LIVORA Solace Side Table",
        category: "Living Room",
        price: 3250,
        image: "images/living-room/solace-side-table.png",
        description: "The Solace Side Table is a practical addition beside your sofa or favorite chair. Use it to keep lamps, drinks, and small personal belongings within easy reach."
    },


    // DINING ROOM

    {
        name: "LIVORA Alder Dining Table",
        category: "Dining Room",
        price: 16500,
        image: "images/dining-room/alder-dining-table.png",
        description: "Bring family and friends together around the Alder Dining Table. Its spacious surface provides room for shared meals, conversations, and everyday dining."
    },
    {
        name: "LIVORA Milan Dining Chair",
        category: "Dining Room",
        price: 3200,
        image: "images/dining-room/milan-dining-chair.png",
        description: "Complete your dining setup with the Milan Dining Chair. Its simple and versatile design makes it easy to pair with different dining tables and interior styles."
    },
    {
        name: "LIVORA Camden Dining Bench",
        category: "Dining Room",
        price: 5500,
        image: "images/dining-room/camden-bench.png",
        description: "The Camden Dining Bench offers an alternative to traditional dining chairs. Its versatile design provides shared seating for family meals and casual gatherings."
    },
    {
        name: "LIVORA Hudson Sideboard",
        category: "Dining Room",
        price: 12800,
        image: "images/dining-room/hudson-sideboard.png",
        description: "Keep your dining essentials neatly stored with the Hudson Sideboard. Its stylish appearance also provides a useful surface for displaying decorations and serving items."
    },
    {
        name: "LIVORA Loft Bar Stool",
        category: "Dining Room",
        price: 2850,
        image: "images/dining-room/loft-bar-stool.png",
        description: "The Loft Bar Stool is designed for elevated counters and kitchen bars. Its compact design makes it a practical seating choice for smaller dining spaces."
    },
    {
        name: "LIVORA Vitrine Display Cabinet",
        category: "Dining Room",
        price: 14500,
        image: "images/dining-room/vitrine-cabinet.png",
        description: "Showcase your favorite glassware, dishes, and collections with the Vitrine Display Cabinet. It combines display space with practical storage for your dining area."
    },


    // BEDROOM

    {
        name: "LIVORA Serenity Queen Bed",
        category: "Bedroom",
        price: 21500,
        image: "images/bedroom/serenity-bed.png",
        description: "Create a relaxing bedroom with the Serenity Queen Bed. Its modern frame provides a comfortable foundation for a restful and inviting sleeping space."
    },
    {
        name: "LIVORA Nook Bedside Table",
        category: "Bedroom",
        price: 3850,
        image: "images/bedroom/nook-bedside-table.png",
        description: "Keep nighttime essentials close with the Nook Bedside Table. Its compact design fits neatly beside your bed while providing convenient space for personal items."
    },
    {
        name: "LIVORA Aria Wardrobe",
        category: "Bedroom",
        price: 17800,
        image: "images/bedroom/aria-wardrobe.png",
        description: "Organize your clothing and accessories with the Aria Wardrobe. Its spacious storage makes it a useful addition to bedrooms that need a tidy and organized look."
    },
    {
        name: "LIVORA Harper Dresser",
        category: "Bedroom",
        price: 8900,
        image: "images/bedroom/harper-dresser.png",
        description: "The Harper Dresser provides practical drawer storage for clothing, accessories, and personal belongings. Its refined appearance complements a variety of bedroom interiors."
    },
    {
        name: "LIVORA Belle Vanity Table",
        category: "Bedroom",
        price: 10500,
        image: "images/bedroom/belle-vanity.png",
        description: "Create your own preparation space with the Belle Vanity Table. Its useful surface provides room for grooming essentials, accessories, and personal decorations."
    },
    {
        name: "LIVORA Willow Bedroom Bench",
        category: "Bedroom",
        price: 5200,
        image: "images/bedroom/willow-bench.png",
        description: "Add useful seating to your bedroom with the Willow Bedroom Bench. Place it near the foot of your bed or use it as a convenient spot for everyday activities."
    },


    // OFFICE ROOM

    {
        name: "LIVORA Axis Office Desk",
        category: "Office Room",
        price: 8500,
        image: "images/office-room/axis-desk.png",
        description: "Build a productive workspace with the Axis Office Desk. Its clean design provides a practical surface for studying, working, and organizing your daily tasks."
    },
    {
        name: "LIVORA Prestige Executive Chair",
        category: "Office Room",
        price: 7800,
        image: "images/office-room/prestige-chair.png",
        description: "Give your workspace a professional look with the Prestige Executive Chair. Its upholstered design makes it a suitable seating option for home offices and study areas."
    },
    {
        name: "LIVORA Archive Filing Cabinet",
        category: "Office Room",
        price: 6500,
        image: "images/office-room/archive-cabinet.png",
        description: "Keep important paperwork and office supplies organized with the Archive Filing Cabinet. Its practical storage design helps maintain a neat workspace."
    },
    {
        name: "LIVORA Ledger Bookshelf",
        category: "Office Room",
        price: 9200,
        image: "images/office-room/ledger-bookshelf.png",
        description: "Arrange books, folders, and work materials with the Ledger Bookshelf. It offers accessible storage while helping keep your home office organized."
    },
    {
        name: "LIVORA Focus Desk Lamp",
        category: "Office Room",
        price: 1850,
        image: "images/office-room/focus-lamp.png",
        description: "Brighten your study or work area with the Focus Desk Lamp. Its adjustable design helps direct light toward your workspace when reading or completing tasks."
    },
    {
        name: "LIVORA Metro Drawer Cabinet",
        category: "Office Room",
        price: 4800,
        image: "images/office-room/metro-drawer.png",
        description: "Store documents, stationery, and other work essentials in the Metro Drawer Cabinet. Its compact design makes it a useful addition to desks and office corners."
    }

];


// =====================================
// PRODUCT RATINGS
// =====================================

let productRatings = [
    4.8, 4.5, 4.7, 4.3, 4.9, 4.6,
    4.7, 4.4, 4.8, 4.6, 4.2, 4.9,
    4.9, 4.5, 4.7, 4.6, 4.8, 4.3,
    4.6, 4.8, 4.4, 4.7, 4.5, 4.2
];

products.forEach(function(product, index) {
    product.rating = productRatings[index];
    // Keep product availability consistent with the Collection page.
    product.available = product.name !== "LIVORA Metro Drawer Cabinet";
});


// =====================================
// PRODUCT DETAILS LINK
// =====================================

function openProductDetails(productName) {

    window.location.href =
        "product-details.html?name=" +
        encodeURIComponent(productName);
}


// =====================================
// DISPLAY PRODUCTS
// =====================================

const requestedCategory = new URLSearchParams(window.location.search).get("category");
let selectedCategory = products.some(function(product) {
    return product.category === requestedCategory;
}) ? requestedCategory : "All";

function displayProducts() {

    let container = document.getElementById("productContainer");

    if (!container) return;

    let categoryTitle = document.getElementById("categoryTitle");
    if (categoryTitle) {
        categoryTitle.textContent = selectedCategory === "All" ? "All Products" : selectedCategory;
    }

    document.querySelectorAll(".filter-btn").forEach(function(button) {
        const buttonCategory = button.textContent.trim() === "All Products"
            ? "All"
            : button.textContent.trim();
        button.classList.toggle("active", buttonCategory === selectedCategory);
    });

    let searchInput = document.getElementById("productSearch");

    let searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let filteredProducts = products.filter(function(product) {

        let matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    container.innerHTML = "";

    filteredProducts.forEach(function(product) {

        let card = document.createElement("div");
        card.className = "catalog-card";
        card.style.cursor = "pointer";

        let stars =
            "★".repeat(Math.floor(product.rating)) +
            "☆".repeat(5 - Math.floor(product.rating));

        card.innerHTML = `

            <div class="catalog-image">
    <img
        src="${product.image}"
        alt="${product.name}"
        onerror="this.onerror=null; this.src='images/livora-logo.png';"
    >
    <button type="button" class="product-wishlist-button" data-wishlist-name="${product.name}" aria-label="Add to wishlist" aria-pressed="false">♡</button>
</div>

            <div class="catalog-info">

                <div class="catalog-card-meta">
                    <p class="catalog-category">${product.category}</p>
                    <span class="availability-badge ${product.available ? 'is-available' : 'is-unavailable'}">${product.available ? 'Available' : 'Unavailable'}</span>
                </div>

                <h3>${product.name}</h3>

                <div class="product-rating">
                    <span class="rating-stars">${stars}</span>
                    <span class="rating-number">
                        ${product.rating.toFixed(1)}
                    </span>
                </div>

                <div class="catalog-bottom">

                    <span class="catalog-price">
                        ₱${product.price.toLocaleString("en-PH")}
                    </span>

                    <button type="button" class="catalog-add-button" ${product.available ? '' : 'disabled'}>
                        ${product.available ? 'Add to Cart' : 'Unavailable'}
                    </button>

                </div>

            </div>

        `;

        card.addEventListener("click", function() {
            openProductDetails(product.name);
        });

        let addButton = card.querySelector(".catalog-add-button");

        addButton.addEventListener("click", function(event) {

            event.stopPropagation();

            addToCart(product.name, product.price, 1);

        });

        const wishlistButton = card.querySelector(".product-wishlist-button");
        wishlistButton.addEventListener("click", function(event) {
            event.stopPropagation();
            toggleWishlist(product.name);
        });

        container.appendChild(card);
    });
    updateWishlistButtons();

    let count = document.getElementById("productCount");
    let noProducts = document.getElementById("noProducts");

    if (count) {
        count.textContent = filteredProducts.length + " products";
    }

    if (noProducts) {
        noProducts.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }
}


// =====================================
// CATEGORY FILTER
// =====================================

function filterProducts(category) {

    selectedCategory = category;

    let buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(function(button) {

        button.classList.remove("active");

        if (
            button.textContent.trim() ===
            (category === "All" ? "All Products" : category)
        ) {
            button.classList.add("active");
        }
    });

    let title = document.getElementById("categoryTitle");

    if (title) {
        title.textContent =
            category === "All" ? "All Products" : category;
    }

    displayProducts();
}


// =====================================
// PRODUCT SEARCH
// =====================================

let productSearch = document.getElementById("productSearch");

if (productSearch) {

    productSearch.addEventListener("input", function() {
        displayProducts();
    });
}


// =====================================
// COLLECTION PAGE PRODUCT SEARCH
// =====================================

let collectionSearch =
    new URLSearchParams(window.location.search).get("search");

if (collectionSearch && productSearch) {

    productSearch.value = collectionSearch;

    displayProducts();
}


// =====================================
// PRODUCT DETAILS PAGE
// =====================================

// Available color choices for each type of LIVORA product.
// These are finish options for the demo store; product photos stay unchanged.
const livoraWoodColors = [
    { name: "Natural Oak", hex: "#C69B68" },
    { name: "Walnut", hex: "#765039" },
    { name: "Dark Mahogany", hex: "#4B2922" },
    { name: "White", hex: "#EEEAE2" },
    { name: "Black", hex: "#292725" }
];

const livoraProductColors = {
    "LIVORA Haven Sofa": [
        { name: "Warm Beige", hex: "#C8B49D" }, { name: "Stone Gray", hex: "#A6A39D" },
        { name: "Charcoal", hex: "#444342" }, { name: "Forest Green", hex: "#536457" },
        { name: "Navy Blue", hex: "#3D4D60" }
    ],
    "LIVORA Elise Accent Chair": [
        { name: "Cream", hex: "#E8DDC8" }, { name: "Taupe", hex: "#A58C75" },
        { name: "Sage Green", hex: "#89917A" }, { name: "Terracotta", hex: "#B86F50" },
        { name: "Charcoal", hex: "#444342" }
    ],
    "LIVORA Milan Dining Chair": [
        { name: "Natural Oak", hex: "#C69B68" }, { name: "Walnut", hex: "#765039" },
        { name: "Black", hex: "#292725" }, { name: "White", hex: "#EEEAE2" },
        { name: "Gray", hex: "#858585" }
    ],
    "LIVORA Loft Bar Stool": [
        { name: "Natural Oak", hex: "#C69B68" }, { name: "Walnut", hex: "#765039" },
        { name: "Matte Black", hex: "#292725" }, { name: "White", hex: "#EEEAE2" },
        { name: "Brass", hex: "#B08D57" }
    ],
    "LIVORA Prestige Executive Chair": [
        { name: "Black", hex: "#292725" }, { name: "Charcoal Gray", hex: "#55565A" },
        { name: "Beige", hex: "#C8B49D" }, { name: "Navy Blue", hex: "#3D4D60" },
        { name: "Burgundy", hex: "#713B43" }
    ],
    "LIVORA Focus Desk Lamp": [
        { name: "Matte Black", hex: "#292725" }, { name: "White", hex: "#EEEAE2" },
        { name: "Brushed Silver", hex: "#AEB3B7" }, { name: "Brass", hex: "#B08D57" },
        { name: "Sage Green", hex: "#89917A" }
    ]
};

function getLivoraProductColors(productName) {
    return livoraProductColors[productName] || livoraWoodColors;
}

function displayProductDetails() {
    const detailsBox = document.getElementById("productDetails");
    if (!detailsBox) return;

    const selectedName = new URLSearchParams(window.location.search).get("name");
    const product = products.find(item => item.name === selectedName);

    if (!product) {
        detailsBox.innerHTML = `
            <div class="empty-cart">
                <h2>Product Not Found</h2>
                <p>We could not find this product.</p>
                <a href="products.html" class="continue-shopping">Browse Products</a>
            </div>`;
        return;
    }

    const rating = Number(product.rating) || 0;
    const stars = "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating));
    const recommendedProducts = products
        .filter(item => item.category === product.category && item.name !== product.name);

    const recommendedHTML = recommendedProducts.map(item => {
        const itemRating = Number(item.rating) || 0;
        const itemStars = "★".repeat(Math.floor(itemRating)) + "☆".repeat(5 - Math.floor(itemRating));
        return `
            <article class="livora-recommended-card" onclick="openProductDetails('${item.name.replace(/'/g, "\'")}')" tabindex="0" role="button" aria-label="View ${item.name}">
                <div class="livora-recommended-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='images/livora-logo.png';">
                    <span class="availability-badge ${item.available ? 'is-available' : 'is-unavailable'}">${item.available ? 'Available' : 'Unavailable'}</span>
                </div>
                <div class="livora-recommended-info">
                    <p class="livora-recommended-category">${item.category}</p>
                    <h4>${item.name}</h4>
                    <p class="livora-recommended-rating"><span>${itemStars}</span> ${itemRating.toFixed(1)}</p>
                    <p class="livora-recommended-price">₱${item.price.toLocaleString("en-PH")}</p>
                </div>
            </article>`;
    }).join("");

    detailsBox.innerHTML = `
        <nav class="livora-breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="products.html">Products</a>
            <span aria-hidden="true">/</span>
            <a href="products.html?category=${encodeURIComponent(product.category)}">${product.category}</a>
            <span aria-hidden="true">/</span>
            <span class="livora-breadcrumb-current" aria-current="page">${product.name}</span>
        </nav>
        <div class="livora-product-main">
            <div class="livora-product-left">
                <div class="livora-product-visual">
                    <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='images/livora-logo.png';">
                    <button type="button" class="product-wishlist-button details-wishlist-button" data-wishlist-name="${product.name}" aria-label="Add to wishlist" aria-pressed="false">♡</button>
                </div>
                <section class="livora-recommended-section" aria-label="Related products">
                    <div class="livora-recommended-layout">
                        <button type="button" class="recommended-arrow recommended-arrow-prev" id="recommendedPrev" aria-label="Previous products">‹</button>
                        <div class="livora-recommended-viewport" id="recommendedViewport">
                            <div class="livora-recommended-grid">
                                ${recommendedHTML || '<p class="livora-no-recommendations">No other products are available in this category.</p>'}
                            </div>
                        </div>
                        <button type="button" class="recommended-arrow recommended-arrow-next" id="recommendedNext" aria-label="Next products">›</button>
                    </div>
                </section>
            </div>
            <div class="livora-product-info">
                <p class="livora-product-category">${product.category}</p>
                <h2>${product.name}</h2>
                <div class="livora-product-rating"><span>${stars}</span><strong>${rating.toFixed(1)}</strong><small>Customer rating</small></div>
                <p class="livora-product-price">₱${product.price.toLocaleString("en-PH")}</p>
                <div class="livora-product-rule"></div>
                <h3>Product Description</h3>
                <p class="livora-product-description">${product.description}</p>
                <p class="livora-product-category-note">Category: ${product.category}</p>
                <p class="livora-detail-availability ${product.available ? 'is-available' : 'is-unavailable'}">${product.available ? '● Available' : '● Currently unavailable'}</p>
                <div class="livora-color-picker">
                    <h3>Choose Color / Finish</h3>
                    <div class="livora-color-options">
                        ${getLivoraProductColors(product.name).map((color, index) => `<button type="button" class="livora-color-swatch ${index === 0 ? 'selected' : ''}" data-color="${color.name}" aria-label="${color.name}" title="${color.name}" style="--swatch-color:${color.hex}"></button>`).join('')}
                    </div>
                    <p>Selected color: <strong id="selectedProductColor">${getLivoraProductColors(product.name)[0].name}</strong></p>
                </div>
                <div class="livora-quantity-row">
                    <span>Quantity</span>
                    <button type="button" onclick="changeDetailsQuantity(-1)" aria-label="Decrease quantity">−</button>
                    <strong id="detailsQuantity">1</strong>
                    <button type="button" onclick="changeDetailsQuantity(1)" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="livora-add-cart" id="detailsAddCart" ${product.available ? '' : 'disabled'}>${product.available ? 'Add to Cart' : 'Currently Unavailable'}</button>
                <button type="button" class="livora-buy-now" id="detailsBuyNow" ${product.available ? '' : 'disabled'}>Continue to Checkout</button>
                <a href="products.html" class="livora-continue-shopping">Continue Shopping</a>
            </div>
        </div>`;

    let selectedColor = getLivoraProductColors(product.name)[0].name;

    document.querySelectorAll(".livora-color-swatch").forEach(function(swatch) {
        swatch.addEventListener("click", function() {
            selectedColor = this.dataset.color;
            document.querySelectorAll(".livora-color-swatch").forEach(function(option) {
                option.classList.remove("selected");
            });
            this.classList.add("selected");
            document.getElementById("selectedProductColor").textContent = selectedColor;
        });
    });

    document.getElementById("detailsAddCart").addEventListener("click", function() {
        const quantity = Number(document.getElementById("detailsQuantity").textContent) || 1;
        addToCart(product.name, product.price, quantity, selectedColor);
    });

    // Buy only the selected product and go straight to checkout.
    document.getElementById("detailsBuyNow").addEventListener("click", function() {
        const quantity = Number(document.getElementById("detailsQuantity").textContent) || 1;
        const selectedItem = {
            name: product.name,
            price: product.price,
            image: product.image,
            description: product.description,
            category: product.category,
            color: selectedColor,
            quantity: quantity
        };
        // Add this product to the existing cart instead of replacing
        // the products that were already added.
        addToCart(
            selectedItem.name,
            selectedItem.price,
            selectedItem.quantity,
            selectedItem.color
        );

        window.location.href = "checkout.html";
    });

    const detailsWishlistButton = detailsBox.querySelector(".details-wishlist-button");
    detailsWishlistButton.addEventListener("click", function(event) {
        event.stopPropagation();
        toggleWishlist(product.name);
    });
    updateWishlistButtons();

    const recommendedViewport = document.getElementById("recommendedViewport");
    const recommendedStep = () => recommendedViewport ? Math.max(240, recommendedViewport.clientWidth * 0.8) : 0;
    document.getElementById("recommendedPrev").addEventListener("click", function() {
        if (recommendedViewport) recommendedViewport.scrollBy({ left: -recommendedStep(), behavior: "smooth" });
    });
    document.getElementById("recommendedNext").addEventListener("click", function() {
        if (recommendedViewport) recommendedViewport.scrollBy({ left: recommendedStep(), behavior: "smooth" });
    });
}

// =====================================
// PRODUCT DETAILS QUANTITY
// =====================================

function changeDetailsQuantity(change) {

    let quantityBox = document.getElementById("detailsQuantity");

    if (!quantityBox) return;

    let quantity = Number(quantityBox.textContent);

    quantity += change;

    if (quantity < 1) {
        quantity = 1;
    }

    quantityBox.textContent = quantity;
}


// =====================================
// CART FUNCTIONS
// =====================================

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}


// =====================================
// CART NOTIFICATION
// =====================================

let notificationTimer;

function showCartNotification(message) {

    let notification = document.getElementById("cartNotification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "cartNotification";
        notification.className = "cart-notification";

        document.body.appendChild(notification);
    }

    notification.textContent = message;

    notification.classList.remove("show");

    clearTimeout(notificationTimer);

    void notification.offsetWidth;

    notification.classList.add("show");

    notificationTimer = setTimeout(function() {
        notification.classList.remove("show");
    }, 2500);
}


// =====================================
// UPDATE CART COUNT
// =====================================

function updateCartCount() {

    let cart = getCart();

    let totalQuantity = 0;

    cart.forEach(function(item) {
        totalQuantity += Number(item.quantity) || 1;
    });

    let cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = totalQuantity > 0 ? String(totalQuantity) : "";
        cartCount.style.display = totalQuantity > 0 ? "flex" : "none";
        const cartLink = cartCount.closest(".cart-link");
        if (cartLink) {
            cartLink.setAttribute("aria-label", totalQuantity > 0
                ? "Shopping cart, " + totalQuantity + (totalQuantity === 1 ? " item" : " items")
                : "Shopping cart, empty");
        }
    }
}


// =====================================
// ADD TO CART
// =====================================

function addToCart(name, price, quantity, color) {

    let cart = getCart();

    let selectedProduct = products.find(function(product) {
        return product.name === name;
    });

    if (selectedProduct && !selectedProduct.available) {
        showCartNotification(name + " is currently unavailable.");
        return false;
    }

    let selectedQuantity = Number(quantity) || 1;

    let existingProduct = cart.find(function(item) {
        return item.name === name && (item.color || "") === (color || "");
    });

    if (existingProduct) {

        existingProduct.quantity =
            (Number(existingProduct.quantity) || 1) + selectedQuantity;

    } else {

        cart.push({

            name: name,
            price: price,

            image: selectedProduct ? selectedProduct.image : "",

            description: selectedProduct
                ? selectedProduct.description
                : "",

            category: selectedProduct
                ? selectedProduct.category
                : "",

            color: color || "",

            quantity: selectedQuantity

        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showCartNotification(
        name + " added to your cart!"
    );
    return true;
}


// =====================================
// REMOVE FROM CART
// =====================================

function removeFromCart(index) {

    let cart = getCart();

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    updateCartCount();
}


// =====================================
// DISPLAY OLD CART ELEMENTS IF PRESENT
// =====================================

function displayCart() {

    let box = document.getElementById("cart-items");

    if (!box) return;

    let total = 0;

    box.innerHTML = "";

    getCart().forEach(function(item, index) {

        let quantity = Number(item.quantity) || 1;
        let itemTotal = item.price * quantity;

        total += itemTotal;

        box.innerHTML += `

            <div class="product">

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>${item.description || ""}</p>

                <p>
                    ₱${item.price.toLocaleString("en-PH")}
                </p>

                <p>Quantity: ${quantity}</p>

                <p>
                    Subtotal: ₱${itemTotal.toLocaleString("en-PH")}
                </p>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>

        `;
    });

    if (total === 0) {
        box.innerHTML = "<p>Your cart is empty.</p>";
    }

    let totalBox = document.getElementById("cart-total");

    if (totalBox) {
        totalBox.textContent =
            "Total: ₱" + total.toLocaleString("en-PH");
    }

    updateCartCount();
}


// =====================================
// WISHLIST FUNCTIONS
// =====================================

function getWishlistKey() {
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
    return user && user.email ? "wishlist_" + user.email.toLowerCase() : "wishlist_guest";
}

function getWishlist() {
    try { return JSON.parse(localStorage.getItem(getWishlistKey())) || []; }
    catch (error) { return []; }
}

function updateWishlistCount() {
    const countBox = document.getElementById("wishlistCount");
    if (!countBox) return;
    const count = getWishlist().length;
    countBox.textContent = count;
    countBox.style.display = count ? "inline-flex" : "none";
}

function isInWishlist(productName) {
    return getWishlist().some(item => item.name === productName);
}

function toggleWishlist(productName) {
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
    if (!user) {
        alert("Please sign in first to add products to your wishlist.");
        localStorage.setItem("pendingWishlistItem", productName);
        const returnTo = "wishlist.html";
        window.location.href = "login.html?return=" + encodeURIComponent(returnTo);
        return;
    }

    const product = (typeof products !== "undefined")
        ? products.find(item => item.name === productName)
        : null;
    if (!product) return;

    let wishlist = getWishlist();
    if (wishlist.some(item => item.name === productName)) {
        wishlist = wishlist.filter(item => item.name !== productName);
    } else {
        wishlist.push({ name: product.name, price: product.price, image: product.image, category: product.category });
    }
    localStorage.setItem(getWishlistKey(), JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistButtons();
    if (document.getElementById("wishlistItems")) displayWishlistPage();
}

function updateWishlistButtons() {
    document.querySelectorAll("[data-wishlist-name]").forEach(button => {
        const saved = isInWishlist(button.getAttribute("data-wishlist-name"));
        button.classList.toggle("is-saved", saved);
        button.setAttribute("aria-pressed", saved ? "true" : "false");
        button.setAttribute("aria-label", saved ? "Remove from wishlist" : "Add to wishlist");
        button.innerHTML = saved ? "♥" : "♡";
    });
}

function displayWishlistPage() {
    const container = document.getElementById("wishlistItems");
    const empty = document.getElementById("wishlistEmpty");
    if (!container) return;
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
    if (!user) {
        window.location.href = "login.html?return=" + encodeURIComponent("wishlist.html");
        return;
    }
    const wishlist = getWishlist();
    if (empty) empty.style.display = wishlist.length ? "none" : "block";
    container.innerHTML = wishlist.map(item => `
        <article class="wishlist-card">
            <a class="wishlist-card-image" href="product-details.html?name=${encodeURIComponent(item.name)}"><img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='images/livora-logo.png';"></a>
            <div class="wishlist-card-info"><p>${item.category || "LIVORA Furniture"}</p><h3>${item.name}</h3><strong>₱${Number(item.price).toLocaleString("en-PH")}</strong>
                <div class="wishlist-card-actions"><button type="button" class="wishlist-add-cart" ${item.name === "LIVORA Metro Drawer Cabinet" ? "disabled" : ""} onclick="addToCart('${item.name.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}', ${Number(item.price)}, 1)">Add to Cart</button><button type="button" class="wishlist-remove" onclick="removeFromWishlist('${item.name.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}')">Remove</button></div>
            </div>
        </article>`).join("");
}

function removeFromWishlist(productName) {
    const wishlist = getWishlist().filter(item => item.name !== productName);
    localStorage.setItem(getWishlistKey(), JSON.stringify(wishlist));
    updateWishlistCount();
    displayWishlistPage();
}

// =====================================
// ACCOUNT FUNCTIONS
// =====================================

function show(id, visible) {

    let element = document.getElementById(id);

    if (element) {
        element.style.display = visible ? "block" : "none";
    }
}

function showCreateAccount() {
    show("signInForm", false);
    show("createAccountForm", true);
}

function showSignIn() {
    show("createAccountForm", false);
    show("signInForm", true);
}

function getUser() {
    return JSON.parse(localStorage.getItem("loggedInUser"));
}


// =====================================
// UPDATE ACCOUNT PAGE
// =====================================

function updatePage() {

    let user = getUser();

    let navAccount = document.getElementById("navAccount");

    if (navAccount) {
        if (user) {
            navAccount.textContent = "My Account";
            navAccount.href = "dashboard.html";
        } else {
            navAccount.textContent = "Log In";
            navAccount.href = "login.html";
        }
    }

    if (user && document.getElementById("userAccount")) {
        if ((window.location.pathname.split("/").pop() || "") === "login.html") {
            const returnPage = new URLSearchParams(window.location.search).get("return");
            if (returnPage === "wishlist.html") {
                window.location.replace("wishlist.html");
            } else {
                window.location.replace("dashboard.html");
            }
            return;
        }

        show("signInForm", false);
        show("createAccountForm", false);
        show("userAccount", true);

        let userName = document.getElementById("userName");
        let userEmail = document.getElementById("userEmail");

        if (userName) {
            userName.textContent = "Name: " + user.name;
        }

        if (userEmail) {
            userEmail.textContent = "Email: " + user.email;
        }

        displayCart();
    }
}


// =====================================
// SIGN OUT
// =====================================

function signOut() {

    localStorage.removeItem("loggedInUser");

    show("userAccount", false);
    show("signInForm", true);

    updatePage();
}


// =====================================
// DISPLAY MESSAGES
// =====================================

function say(id, text, color) {

    let message = document.getElementById(id);

    if (message) {
        message.textContent = text;
        message.style.color = color;
    }
}


// =====================================
// REGISTER ACCOUNT
// =====================================

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("registerName").value;

        let email = document.getElementById("registerEmail")
            .value.toLowerCase();

        let password = document.getElementById("registerPassword").value;

        let confirmPassword = document.getElementById("confirmPassword").value;

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        if (password !== confirmPassword) {

            say("registerMessage", "Passwords do not match!", "red");

        } else if (accounts.some(function(account) {
            return account.email.toLowerCase() === email;
        })) {

            say("registerMessage", "Email already registered!", "red");

        } else {

            accounts.push({
                name: name,
                email: email,
                password: password
            });

            localStorage.setItem("accounts", JSON.stringify(accounts));

            say("registerMessage", "Account created successfully!", "green");

            registerForm.reset();
        }
    });
}


// =====================================
// LOGIN ACCOUNT
// =====================================

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail")
            .value.toLowerCase();

        let password = document.getElementById("loginPassword").value;

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let user = accounts.find(function(account) {

            return account.email.toLowerCase() === email &&
                account.password === password;

        });

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify(user));

            const returnPage = new URLSearchParams(window.location.search).get("return");
            const pendingWishlistItem = localStorage.getItem("pendingWishlistItem");
            if (pendingWishlistItem) {
                const pendingProduct = products.find(item => item.name === pendingWishlistItem);
                if (pendingProduct) {
                    let savedItems = getWishlist();
                    if (!savedItems.some(item => item.name === pendingProduct.name)) {
                        savedItems.push({ name: pendingProduct.name, price: pendingProduct.price, image: pendingProduct.image, category: pendingProduct.category });
                        localStorage.setItem(getWishlistKey(), JSON.stringify(savedItems));
                    }
                }
                localStorage.removeItem("pendingWishlistItem");
            }
            if (returnPage === "wishlist.html" || pendingWishlistItem) {
                window.location.href = "wishlist.html";
                return;
            }
            window.location.href = "dashboard.html";
            return;

        } else {

            say("loginMessage", "Incorrect email or password!", "red");
        }
    });
}


// =====================================
// CONTACT FORM
// =====================================

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("contactName").value.trim();

        let successMessage = document.getElementById("contactSuccess");

        if (successMessage) {

            successMessage.textContent =
                "Thank you, " + name +
                "! Your message has been submitted successfully. " +
                "We appreciate you contacting LIVORA.";

        }

        contactForm.reset();
    });
}


// =====================================
// INITIALIZE PAGE FUNCTIONS
// =====================================

updatePage();

displayProducts();

displayProductDetails();

displayCart();

updateCartCount();


// Initialize wishlist indicators and page content.
document.addEventListener("DOMContentLoaded", function() {
    updateWishlistCount();
    updateWishlistButtons();
    if (document.getElementById("wishlistItems")) displayWishlistPage();
});
