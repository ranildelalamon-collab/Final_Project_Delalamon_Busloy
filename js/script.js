// =========================
// HERO IMAGE SLIDER
// =========================

let slider = document.querySelector(".hero-slides");

let slides = document.querySelectorAll(".hero-slide");

// Only run slider if it exists
if (slider && slides.length > 0) {

    // Clone the first and last images
    let firstClone = slides[0].cloneNode(true);
    let lastClone = slides[slides.length - 1].cloneNode(true);

    slider.appendChild(firstClone);
    slider.insertBefore(lastClone, slides[0]);

    let currentImage = 1;

    let isMoving = false;

    slider.style.transition = "none";
    slider.style.transform = "translateX(-100%)";


    // Show selected image
    function showImage() {

        isMoving = true;

        slider.style.transition = "transform 0.7s ease-in-out";

        slider.style.transform =
            "translateX(-" + (currentImage * 100) + "%)";
    }


    // NEXT BUTTON
    function nextImage() {

        if (isMoving) return;

        currentImage++;

        showImage();
    }


    // PREVIOUS BUTTON
    function previousImage() {

        if (isMoving) return;

        currentImage--;

        showImage();
    }


    // When animation finishes
    slider.addEventListener("transitionend", function() {

        if (currentImage === slides.length + 1) {

            slider.style.transition = "none";

            currentImage = 1;

            slider.style.transform = "translateX(-100%)";
        }

        else if (currentImage === 0) {

            slider.style.transition = "none";

            currentImage = slides.length;

            slider.style.transform =
                "translateX(-" + (currentImage * 100) + "%)";
        }

        isMoving = false;

    });

}


// =========================
// SHOPPING CART
// =========================

// Add product to cart
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

}


// =========================
// UPDATE CART COUNTER
// =========================

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = cart.length;

    }

}


// =========================
// DISPLAY CART PRODUCTS
// =========================

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");

    let cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(product, index) {

        total += product.price;

        cartItems.innerHTML += `
            <div class="product">

                <h3>${product.name}</h3>

                <p>₱${product.price.toLocaleString()}</p>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    cartTotal.textContent = "Total: ₱" + total.toLocaleString();

}


// =========================
// REMOVE PRODUCT FROM CART
// =========================

function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    updateCartCount();

}


// =========================
// CONTACT FORM
// =========================

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        contactForm.reset();

    });

}


// =========================
// LOAD PAGE FUNCTIONS
// =========================

updateCartCount();

displayCart();

// =========================
// ACCOUNT SYSTEM
// =========================

// SHOW CREATE ACCOUNT
function showCreateAccount() {

    document.getElementById("signInForm").style.display = "none";

    document.getElementById("createAccountForm").style.display = "block";

}


// SHOW SIGN IN
function showSignIn() {

    document.getElementById("createAccountForm").style.display = "none";

    document.getElementById("signInForm").style.display = "block";

}


// CREATE ACCOUNT
let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("registerName").value;
        let email = document.getElementById("registerEmail").value;
        let password = document.getElementById("registerPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {

            message.textContent = "Passwords do not match!";
            message.style.color = "red";

            return;

        }

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let existingAccount = accounts.find(function(account) {
            return account.email.toLowerCase() === email.toLowerCase();
        });

        if (existingAccount) {

            message.textContent = "Email already registered!";
            message.style.color = "red";

            return;

        }

        accounts.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("accounts", JSON.stringify(accounts));

        message.textContent = "Account created successfully!";
        message.style.color = "green";

        registerForm.reset();

    });

}


// SIGN IN
let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

        let user = accounts.find(function(account) {

            return account.email.toLowerCase() === email.toLowerCase()
                && account.password === password;

        });

        let message = document.getElementById("loginMessage");

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify(user));

            showUserAccount(user);

        } else {

            message.textContent = "Incorrect email or password!";
            message.style.color = "red";

        }

    });

}


// SHOW ACCOUNT INFORMATION
function showUserAccount(user) {

    document.getElementById("signInForm").style.display = "none";

    document.getElementById("createAccountForm").style.display = "none";

    document.getElementById("userAccount").style.display = "block";

    document.getElementById("userName").textContent =
        "Name: " + user.name;

    document.getElementById("userEmail").textContent =
        "Email: " + user.email;

}


// SIGN OUT
function signOut() {

    localStorage.removeItem("loggedInUser");

    document.getElementById("userAccount").style.display = "none";

    document.getElementById("signInForm").style.display = "block";

}


// CHECK LOGGED IN USER
let savedUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (savedUser && document.getElementById("userAccount")) {

    showUserAccount(savedUser);

}
