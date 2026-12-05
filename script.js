
/* =================================
   VOICES FOR PALESTINE - JAVASCRIPT
================================= */

/* =================================
   PRODUCT DATABASE
================================= */

const products = [
    {
        id: 1,
        name: "Olive Branch",
        category: "prints",
        price: 25,
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700",
        tag: "BESTSELLER"
    },
    {
        id: 2,
        name: "Heritage in Colour",
        category: "prints",
        price: 30,
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=700",
        tag: "NEW"
    },
    {
        id: 3,
        name: "Palestinian Stories",
        category: "cards",
        price: 15,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=700",
        tag: "HANDMADE"
    },
    {
        id: 4,
        name: "Creative Forms",
        category: "stationery",
        price: 18,
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700",
        tag: ""
    },
    {
        id: 5,
        name: "A Place Called Home",
        category: "prints",
        price: 28,
        image: "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=700",
        tag: ""
    },
    {
        id: 6,
        name: "Little Messages",
        category: "cards",
        price: 12,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700",
        tag: ""
    },
    {
        id: 7,
        name: "Art & Memory",
        category: "prints",
        price: 35,
        image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=700",
        tag: "LIMITED"
    },
    {
        id: 8,
        name: "Everyday Creativity",
        category: "stationery",
        price: 20,
        image: "https://images.unsplash.com/photo-1577083288073-40892c0860a4?w=700",
        tag: ""
    }
];


/* =================================
   SELECT HTML ELEMENTS
================================= */

const productGrid = document.getElementById("product-grid");
const cartCount = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const sortSelect = document.getElementById("sort-products");

let cart = [];
let activeCategory = "all";


/* =================================
   DISPLAY PRODUCTS
================================= */

function displayProducts() {

    if (!productGrid) return;

    let filteredProducts = [...products];

    if (activeCategory !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === activeCategory
        );
    }

    const sortValue = sortSelect ? sortSelect.value : "featured";

    if (sortValue === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortValue === "az") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                ${product.tag ? `
                    <span class="product-tag">
                        ${product.tag}
                    </span>
                ` : ""}

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>€${product.price.toFixed(2)}</p>

                <button
                    class="add-button"
                    data-product-id="${product.id}"
                    type="button"
                >
                    ADD TO BAG +
                </button>

            </div>

        </article>

    `).join("");

}


/* =================================
   CATEGORY FILTERS
================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        displayProducts();

    });

});


/* =================================
   SORT PRODUCTS
================================= */

if (sortSelect) {
    sortSelect.addEventListener("change", displayProducts);
}


/* =================================
   ADD PRODUCTS TO CART
================================= */

if (productGrid) {

    productGrid.addEventListener("click", event => {

        const button = event.target.closest(".add-button");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        const product = products.find(item => item.id === productId);

        if (!product) return;

        cart.push(product);

        updateCart();

        button.textContent = "ADDED ✓";

        setTimeout(() => {
            button.textContent = "ADD TO BAG +";
        }, 1200);

    });

}


/* =================================
   UPDATE CART
================================= */

function updateCart() {

    // The cart button is optional.
    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (cartItems) {

        if (cart.length === 0) {

            cartItems.innerHTML = "<p>Your bag is empty.</p>";

        } else {

            cartItems.innerHTML = cart.map((product, index) => `

                <div class="cart-item">

                    <span>
                        ${product.name}
                        <br>
                        €${product.price.toFixed(2)}
                    </span>

                    <button
                        class="remove-item"
                        data-index="${index}"
                        aria-label="Remove ${product.name}"
                        type="button"
                    >
                        ×
                    </button>

                </div>

            `).join("");

        }

    }

    const total = cart.reduce((sum, product) => {
        return sum + product.price;
    }, 0);

    if (cartTotal) {
        cartTotal.textContent = "€" + total.toFixed(2);
    }

}


/* =================================
   REMOVE PRODUCTS FROM CART
================================= */

if (cartItems) {

    cartItems.addEventListener("click", event => {

        const button = event.target.closest(".remove-item");

        if (!button) return;

        const index = Number(button.dataset.index);

        cart.splice(index, 1);

        updateCart();

    });

}


/* =================================
   OPEN AND CLOSE CART
================================= */

function openCart() {

    if (!cartPanel || !cartOverlay) return;

    cartPanel.classList.add("open");
    cartOverlay.classList.add("open");

    document.body.style.overflow = "hidden";

}


function closeCart() {

    if (!cartPanel || !cartOverlay) return;

    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("open");

    document.body.style.overflow = "";

}


// The BAG button is optional.
const cartOpenButton = document.getElementById("cart-open");

if (cartOpenButton) {
    cartOpenButton.addEventListener("click", openCart);
}

const cartCloseButton = document.getElementById("cart-close");

if (cartCloseButton) {
    cartCloseButton.addEventListener("click", closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
}


/* =================================
   MOBILE MENU
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("open");

        menuToggle.textContent =
            navigation.classList.contains("open") ? "×" : "☰";

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            menuToggle.textContent = "☰";

        });

    });

}


/* =================================
   NEWSLETTER
================================= */

const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const message = document.getElementById("newsletter-message");

        if (message) {
            message.textContent =
                "Thank you for your interest! Newsletter registration needs to be connected.";
        }

        newsletterForm.reset();

    });

}


/* =================================
   CHECKOUT DEMO
================================= */

const checkoutButton = document.getElementById("checkout");

if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        const message = document.getElementById("cart-message");

        if (!message) return;

        if (cart.length === 0) {

            message.textContent = "Your bag is empty.";

        } else {

            message.textContent =
                "Your cart is ready. Connect a payment provider to enable checkout.";

        }

    });

}

/* =================================
   READ MORE MODALS
================================= */

function initialiseReadMoreModals() {

    const triggers = document.querySelectorAll(
        '[data-read-more], #read-more-open'
    );

    triggers.forEach(trigger => {

        const modalId =
            trigger.dataset.readMore || "read-more-overlay";

        const overlay = document.getElementById(modalId);

        if (!overlay) return;

        const layout = overlay.querySelector(".read-more-layout");
        const content = overlay.querySelector(".read-more-content");

        const pages = Array.from(
            overlay.querySelectorAll(".read-more-page")
        );

        const prevButton = overlay.querySelector(
            ".read-more-prev, #read-more-prev"
        );

        const nextButton = overlay.querySelector(
            ".read-more-next, #read-more-next"
        );

        const counter = overlay.querySelector(
            ".read-more-counter, #read-more-counter"
        );

        const chapterLinks = overlay.querySelectorAll(".chapter-link");

        if (
            !layout ||
            !content ||
            !prevButton ||
            !nextButton ||
            !counter ||
            pages.length === 0
        ) {
            console.error("Read More popup is missing elements:", modalId);
            return;
        }

        // Create close button if it doesn't already exist.
        let closeButton = overlay.querySelector(".read-more-close");

        if (!closeButton) {

            closeButton = document.createElement("button");

            closeButton.className = "read-more-close";
            closeButton.type = "button";
            closeButton.setAttribute("aria-label", "Close popup");
            closeButton.innerHTML = "&times;";

            layout.appendChild(closeButton);

        }

        let currentPage = 0;


        /* SHOW CHAPTER */

        function showPage(index) {

            if (index < 0 || index >= pages.length) return;

            currentPage = index;

            pages.forEach((page, pageIndex) => {

                page.classList.toggle(
                    "active",
                    pageIndex === currentPage
                );

            });

            chapterLinks.forEach(link => {

                const targetId = link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    targetId === "#" + pages[currentPage].id
                );

            });

            content.scrollTop = 0;

            updateNavigation();

        }


        /* UPDATE NAVIGATION */

        function updateNavigation() {

            prevButton.disabled = currentPage === 0;

            nextButton.disabled = currentPage === pages.length - 1;

            counter.textContent =
                String(currentPage + 1).padStart(2, "0") +
                " / " +
                String(pages.length).padStart(2, "0");

        }


        /* OPEN POPUP */

        function openModal() {

            showPage(0);

            overlay.classList.add("active");

            document.body.style.overflow = "hidden";

            closeButton.focus();

        }


        /* CLOSE POPUP */

        function closeModal() {

            overlay.classList.remove("active");

            document.body.style.overflow = "";

            trigger.focus();

        }


        /* OPEN CHAPTER THROUGH HREF */

        chapterLinks.forEach(link => {

            link.addEventListener("click", function(event) {

                event.preventDefault();

                const targetId = link.getAttribute("href").substring(1);

                const targetIndex = pages.findIndex(
                    page => page.id === targetId
                );

                if (targetIndex !== -1) {
                    showPage(targetIndex);
                }

            });

        });


        /* BUTTONS */

        trigger.addEventListener("click", openModal);

        closeButton.addEventListener("click", closeModal);

        nextButton.addEventListener("click", () => {
            showPage(currentPage + 1);
        });

        prevButton.addEventListener("click", () => {
            showPage(currentPage - 1);
        });


        /* CLICK OUTSIDE */

        overlay.addEventListener("click", event => {

            if (event.target === overlay) {
                closeModal();
            }

        });


        showPage(0);

    });

}


/* =================================
   GLOBAL ESCAPE KEY
================================= */

document.addEventListener("keydown", function(event) {

    if (event.key !== "Escape") return;

    // Close image popup
    if (
        imagePopup &&
        imagePopup.classList.contains("active")
    ) {
        closeImagePopup();
        return;
    }

    // Close an open Read More popup
    const activeReadMore = document.querySelector(
        ".read-more-overlay.active"
    );

    if (activeReadMore) {

        activeReadMore.classList.remove("active");

        document.body.style.overflow = "";

    }

});

/* =================================
   FULL IMAGE POPUP
================================= */

const imagePopup = document.getElementById("image-popup");
const imagePopupFull = document.getElementById("image-popup-full");
const imagePopupClose = document.getElementById("image-popup-close");

const imageTriggers = document.querySelectorAll(".image-popup-trigger");


function openImagePopup(imageUrl, imageAlt) {

    if (!imagePopup || !imagePopupFull) return;

    imagePopupFull.src = imageUrl;
    imagePopupFull.alt = imageAlt || "Enlarged image";

    imagePopup.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeImagePopup() {

    if (!imagePopup) return;

    imagePopup.classList.remove("active");

    document.body.style.overflow = "";

}


imageTriggers.forEach(trigger => {

    trigger.addEventListener("click", function(event) {

        event.preventDefault();

        const image = trigger.querySelector("img");

        const imageUrl = trigger.getAttribute("href");

        const imageAlt = image
            ? image.alt
            : "Enlarged image";

        openImagePopup(imageUrl, imageAlt);

    });

});


if (imagePopupClose) {

    imagePopupClose.addEventListener("click", closeImagePopup);

}


if (imagePopup) {

    imagePopup.addEventListener("click", function(event) {

        if (event.target === imagePopup) {
            closeImagePopup();
        }

    });

}

document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("image-popup");
    const popupImage = document.getElementById("image-popup-full");
    const closeButton = document.getElementById("image-popup-close");

    const imageTriggers = document.querySelectorAll(".image-popup-trigger");

    if (!popup || !popupImage || !closeButton) {
        console.error("Image popup elements are missing from the HTML.");
        return;
    }

    // Open full-size image
    imageTriggers.forEach(function (trigger) {

        trigger.addEventListener("click", function (event) {
            event.preventDefault();

            popupImage.src = trigger.href;
            popup.classList.add("active");

            document.body.style.overflow = "hidden";
        });

    });

    // Close popup
    function closeImagePopup() {
        popup.classList.remove("active");
        popupImage.src = "";
        document.body.style.overflow = "";
    }

    // Close using X button
    closeButton.addEventListener("click", closeImagePopup);

    // Close by clicking outside the image
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            closeImagePopup();
        }
    });

    // Close by pressing ESC
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && popup.classList.contains("active")) {
            closeImagePopup();
        }
    });

});

displayProducts();
updateCart();
initialiseReadMoreModals();