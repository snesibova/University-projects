let quantity = 0;
let currentImage = 1;

const images = {
    1: "shoe1.png",
    2: "shoe2.png",
    3: "shoe3.png",
    4: "shoe4.png"
};

function changeImage(number) {
    currentImage = number;

    document.getElementById("mainImage").src = images[number];
}

function increase() {
    quantity++;
    document.getElementById("quantity").textContent = quantity;
}

function decrease() {
    if (quantity > 0) {
        quantity--;
    }

    document.getElementById("quantity").textContent = quantity;
}

function addToCart() {

    if (quantity === 0) {
        alert("Please select a quantity.");
        return;
    }

    document.getElementById("cartContent").innerHTML = `
        <div class="cart-item">
            <p>Fall Limited Edition Sneakers</p>
            <p>$125.00 × ${quantity}</p>
            <button onclick="removeFromCart()">Delete</button>
        </div>
    `;

    alert("Product added to cart!");
}

function removeFromCart() {

    quantity = 0;

    document.getElementById("quantity").textContent = 0;

    document.getElementById("cartContent").innerHTML = `
        <p class="empty">Your cart is empty.</p>
    `;
}

function toggleCart() {

    const cart = document.getElementById("cartBox");

    if (cart.style.display === "block") {
        cart.style.display = "none";
    } else {
        cart.style.display = "block";
    }
}

function openLightbox() {

    if (window.innerWidth <= 768) {
        return;
    }

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightboxImage").src = images[currentImage];
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function nextImage() {

    currentImage++;

    if (currentImage > 4) {
        currentImage = 1;
    }

    document.getElementById("lightboxImage").src = images[currentImage];
}

function previousImage() {

    currentImage--;

    if (currentImage < 1) {
        currentImage = 4;
    }

    document.getElementById("lightboxImage").src = images[currentImage];
}

function changeLightboxImage(number) {

    currentImage = number;

    document.getElementById("lightboxImage").src = images[number];
}