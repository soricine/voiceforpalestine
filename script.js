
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

        // Hero uses the first popup by default.
        // About Us uses the popup specified in data-read-more.
        const modalId =
            trigger.dataset.readMore || "read-more-overlay";

        const overlay = document.getElementById(modalId);

        if (!overlay) {
            console.error("Read More popup not found:", modalId);
            return;
        }

        const modal = overlay.querySelector(".read-more-modal");
        const closeButton = overlay.querySelector(".read-more-close");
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

        if (
            !modal ||
            !closeButton ||
            !content ||
            !prevButton ||
            !nextButton ||
            !counter ||
            pages.length === 0
        ) {
            console.error(
                "Read More popup is missing an element:",
                modalId
            );
            return;
        }

        let currentPage = 0;

        /* Show selected page */

        function showPage(index) {

            if (index < 0 || index >= pages.length) return;

            currentPage = index;

            pages.forEach((page, pageIndex) => {

                page.classList.toggle(
                    "active",
                    pageIndex === currentPage
                );

            });

            content.scrollTop = 0;

            updateNavigation();

        }


        /* Update Previous / Next buttons */

        function updateNavigation() {

            prevButton.disabled = currentPage === 0;

            nextButton.disabled =
                currentPage === pages.length - 1;

            counter.textContent =
                String(currentPage + 1).padStart(2, "0") +
                " / " +
                String(pages.length).padStart(2, "0");

        }


        /* Open popup */

        function openModal() {

            showPage(0);

            overlay.classList.add("active");

            document.body.style.overflow = "hidden";

            closeButton.focus();

        }


        /* Close popup */

        function closeModal() {

            overlay.classList.remove("active");

            document.body.style.overflow = "";

            trigger.focus();

        }


        /* Event listeners */

        trigger.addEventListener("click", openModal);

        closeButton.addEventListener("click", closeModal);

        nextButton.addEventListener("click", () => {
            showPage(currentPage + 1);
        });

        prevButton.addEventListener("click", () => {
            showPage(currentPage - 1);
        });


        // Close when clicking the dark background.
        overlay.addEventListener("click", event => {

            if (event.target === overlay) {
                closeModal();
            }

        });


        // Close with Escape.
        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                overlay.classList.contains("active")
            ) {
                closeModal();
            }

        });


        // Set the initial page and counter.
        showPage(0);

    });

}
/* =================================
   FULL IMAGE POPUP
================================= */

const imagePopup = document.getElementById("image-popup");
const imagePopupOpen = document.getElementById("image-popup-open");
const imagePopupClose = document.getElementById("image-popup-close");

if (imagePopup && imagePopupOpen && imagePopupClose) {

    // Open image popup
    imagePopupOpen.addEventListener("click", function(event) {

        event.preventDefault();

        imagePopup.classList.add("active");

        document.body.style.overflow = "hidden";

    });

    // Close with X
    imagePopupClose.addEventListener("click", function() {

        imagePopup.classList.remove("active");

        document.body.style.overflow = "";

    });

    // Close by clicking outside the image
    imagePopup.addEventListener("click", function(event) {

        if (event.target === imagePopup) {

            imagePopup.classList.remove("active");

            document.body.style.overflow = "";

        }

    });

    // Close with Escape
    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            imagePopup.classList.contains("active")
        ) {

            imagePopup.classList.remove("active");

            document.body.style.overflow = "";

        }

    });

} else {

    console.error("Image popup elements were not found.");

}

displayProducts();
updateCart();
initialiseReadMoreModals();