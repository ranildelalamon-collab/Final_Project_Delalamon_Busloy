
let slider = document.querySelector(".hero-slides");

let slides = document.querySelectorAll(".hero-slide");

// Clone the first and last images
let firstClone = slides[0].cloneNode(true);
let lastClone = slides[slides.length - 1].cloneNode(true);

// Add clones to the slider
slider.appendChild(firstClone);
slider.insertBefore(lastClone, slides[0]);

// Starting position
let currentImage = 1;

// Prevent clicking during animation
let isMoving = false;

// Set starting position
slider.style.transition = "none";
slider.style.transform = "translateX(-100%)";


// Show the selected image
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

    // Reached the cloned first image
    if (currentImage === slides.length + 1) {

        slider.style.transition = "none";

        currentImage = 1;

        slider.style.transform = "translateX(-100%)";
    }

    // Reached the cloned last image
    else if (currentImage === 0) {

        slider.style.transition = "none";

        currentImage = slides.length;

        slider.style.transform =
            "translateX(-" + (currentImage * 100) + "%)";
    }

    isMoving = false;

});
