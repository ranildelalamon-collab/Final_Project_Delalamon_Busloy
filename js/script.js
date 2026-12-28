
// ===== HERO SLIDER =====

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

    slider.addEventListener("transitionend", function () {

        slider.style.transition = "none";

        if (current > slides.length) current = 1;
        if (current < 1) current = slides.length;

        moveSlider();
        moving = false;
    });
}


// ===== PRODUCT LIST =====

let products = [

    // LIVING ROOM

    {
        name: "LIVORA Haven Sofa",
        category: "Living Room",
        price: 18500,
        image: "images/living-room/haven-sofa.png",
        description: "Modern 3-seater sofa with comfortable cushioning."
    },

    {
        name: "LIVORA Elise Accent Chair",
        category: "Living Room",
        price: 7250,
        image: "images/living-room/elise-chair.png",
        description: "Elegant accent chair for a cozy seating area."
    },

    {
        name: "LIVORA Oak Coffee Table",
        category: "Living Room",
        price: 5800,
        image: "images/living-room/oak-coffee-table.png",
        description: "Simple wooden centerpiece for your living room."
    },

    {
        name: "LIVORA Forma TV Console",
        category: "Living Room",
        price: 9500,
        image: "images/living-room/forma-tv-console.png",
        description: "Functional media cabinet with spacious storage."
    },

    {
        name: "LIVORA Heritage Bookshelf",
        category: "Living Room",
        price: 8200,
        image: "images/living-room/heritage-bookshelf.png",
        description: "Organized shelving for books and decorations."
    },

    {
        name: "LIVORA Solace Side Table",
        category: "Living Room",
        price: 3250,
        image: "images/living-room/solace-side-table.png",
        description: "Compact side table for everyday essentials."
    },


    // DINING ROOM

    {
        name: "LIVORA Alder Dining Table",
        category: "Dining Room",
        price: 16500,
        image: "images/dining-room/alder-dining-table.png",
        description: "Spacious wooden dining table for family meals."
    },

    {
        name: "LIVORA Milan Dining Chair",
        category: "Dining Room",
        price: 3200,
        image: "images/dining-room/milan-dining-chair.png",
        description: "Comfortable dining chair with a clean design."
    },

    {
        name: "LIVORA Camden Dining Bench",
        category: "Dining Room",
        price: 5500,
        image: "images/dining-room/camden-bench.png",
        description: "Versatile wooden bench for shared dining spaces."
    },

    {
        name: "LIVORA Hudson Sideboard",
        category: "Dining Room",
        price: 12800,
        image: "images/dining-room/hudson-sideboard.png",
        description: "Stylish storage cabinet for dining essentials."
    },

    {
        name: "LIVORA Loft Bar Stool",
        category: "Dining Room",
        price: 2850,
        image: "images/dining-room/loft-bar-stool.png",
        description: "Simple elevated seating for kitchen counters."
    },

    {
        name: "LIVORA Vitrine Display Cabinet",
        category: "Dining Room",
        price: 14500,
        image: "images/dining-room/vitrine-cabinet.png",
        description: "Display cabinet for glassware and collections."
    },


    // BEDROOM

    {
        name: "LIVORA Serenity Queen Bed",
        category: "Bedroom",
        price: 21500,
        image: "images/bedroom/serenity-bed.png",
        description: "Comfortable queen-size bed frame with a modern finish."
    },

    {
        name: "LIVORA Nook Bedside Table",
        category: "Bedroom",
        price: 3850,
        image: "images/bedroom/nook-bedside-table.png",
        description: "Compact bedside storage for personal essentials."
    },

    {
        name: "LIVORA Aria Wardrobe",
        category: "Bedroom",
        price: 17800,
        image: "images/bedroom/aria-wardrobe.png",
        description: "Spacious wardrobe for organized clothing storage."
    },

    {
        name: "LIVORA Harper Dresser",
        category: "Bedroom",
        price: 8900,
        image: "images/bedroom/harper-dresser.png",
        description: "Practical drawer storage with a refined appearance."
    },

    {
        name: "LIVORA Belle Vanity Table",
        category: "Bedroom",
        price: 10500,
        image: "images/bedroom/belle-vanity.png",
        description: "Personal grooming table with convenient storage."
    },

    {
        name: "LIVORA Willow Bedroom Bench",
        category: "Bedroom",
        price: 5200,
        image: "images/bedroom/willow-bench.png",
        description: "A functional seating accent for your bedroom."
    },


    // OFFICE ROOM

    {
        name: "LIVORA Axis Office Desk",
        category: "Office Room",
        price: 8500,
        image: "images/office-room/axis-desk.png",
        description: "Clean and functional desk for work and study."
    },

    {
        name: "LIVORA Prestige Executive Chair",
        category: "Office Room",
        price: 7800,
        image: "images/office-room/prestige-chair.png",
        description: "Upholstered office chair with a professional finish."
    },

    {
        name: "LIVORA Archive Filing Cabinet",
        category: "Office Room",
        price: 6500,
        image: "images/office-room/archive-cabinet.png",
        description: "Convenient storage for documents and office supplies."
    },

    {
        name: "LIVORA Ledger Bookshelf",
        category: "Office Room",
        price: 9200,
        image: "images/office-room/ledger-bookshelf.png",
        description: "Organized shelving for books and work materials."
    },

    {
        name: "LIVORA Focus Desk Lamp",
        category: "Office Room",
        price: 1850,
        image: "images/office-room/focus-lamp.png",
        description: "Adjustable lighting for a focused workspace."
    },

    {
        name: "LIVORA Metro Drawer Cabinet",
        category: "Office Room",
        price: 4800,
        image: "images/office-room/metro-drawer.png",
        description: "Compact drawer storage for office essentials."
    }

];


// ===== DISPLAY PRODUCTS =====

let selectedCategory = "All";

function displayProducts() {

    let container = document.getElementById("productContainer");

    if (!container) return;

    let searchInput = document.getElementById("productSearch");
    let searchText = searchInput ? searchInput.value.toLowerCase() : "";

    let filteredProducts = products.filter(function (product) {

        let matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    container.innerHTML = "";

    filteredProducts.forEach(function (product) {

        container.innerHTML += `
            <div class="catalog-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.onerror=null; this.src='images/livora-logo.png';"
                >

                <div class="catalog-info">

                    <p class="catalog-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="catalog-description">
                        ${product.description}
                    </p>

                    <div class="catalog-bottom">

                        <span class="catalog-price">
                            ₱${product.price.toLocaleString("en-PH")}
                        </span>

                        <button onclick="addToCart('${product.name}', ${product.price})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;
    });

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


// ===== CATEGORY FILTER =====

function filterProducts(category) {

    selectedCategory = category;

    let buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(function (button) {

        button.classList.remove("active");

        if (button.textContent.trim() ===
            (category === "All" ? "All Products" : category)) {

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


// ===== PRODUCT SEARCH =====

let productSearch = document.getElementById("productSearch");

if (productSearch) {
    productSearch.addEventListener("input", function () {
        displayProducts();
    });
}


// Show all products when the page opens

displayProducts();


// ===== CART =====

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function addToCart(name, price) {

    if (!getUser()) {
        alert("Please sign in first before adding products to your cart.");
        window.location.href = "login.html";
        return;
    }

    let cart = getCart();

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " has been added to your cart!");
}

function removeFromCart(index) {

    let cart = getCart();

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

function displayCart() {

    let box = document.getElementById("cart-items");

    if (!box) return;

    let total = 0;

    box.innerHTML = "";

    getCart().forEach(function (item, index) {

        total += item.price;

        box.innerHTML += `
            <div class="product">

                <h3>${item.name}</h3>

                <p>₱${item.price.toLocaleString("en-PH")}</p>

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
}


// ===== ACCOUNT =====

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

function updatePage() {

    let user = getUser();

    let navAccount = document.getElementById("navAccount");

    if (navAccount) {
        navAccount.textContent = user ? "My Account" : "Sign In";
    }

    if (user && document.getElementById("userAccount")) {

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

function signOut() {

    localStorage.removeItem("loggedInUser");

    show("userAccount", false);
    show("signInForm", true);

    updatePage();
}

function say(id, text, color) {

    let message = document.getElementById(id);

    if (message) {
        message.textContent = text;
        message.style.color = color;
    }
}


// ===== REGISTER ACCOUNT =====

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("registerName").value;

        let email = document.getElementById("registerEmail")
            .value.toLowerCase();

        let password = document.getElementById("registerPassword").value;

        let confirmPassword =
            document.getElementById("confirmPassword").value;

        let accounts =
            JSON.parse(localStorage.getItem("accounts")) || [];

        if (password !== confirmPassword) {

            say("registerMessage", "Passwords do not match!", "red");

        } else if (accounts.some(function (account) {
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


// ===== LOGIN ACCOUNT =====

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail")
            .value.toLowerCase();

        let password = document.getElementById("loginPassword").value;

        let accounts =
            JSON.parse(localStorage.getItem("accounts")) || [];

        let user = accounts.find(function (account) {

            return account.email.toLowerCase() === email &&
                account.password === password;
        });

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify(user));

            updatePage();

        } else {

            say("loginMessage", "Incorrect email or password!", "red");
        }
    });
}


// ===== UPDATE ACCOUNT NAVIGATION =====

updatePage();

// ===== CONTACT FORM =====

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("contactName").value.trim();

        let successMessage = document.getElementById("contactSuccess");

        successMessage.textContent =
            "Thank you, " + name + "! Your message has been submitted successfully. We appreciate you contacting LIVORA.";

        contactForm.reset();
    });
}
