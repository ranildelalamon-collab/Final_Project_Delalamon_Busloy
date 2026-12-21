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