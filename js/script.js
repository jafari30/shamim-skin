const heroVisual = document.querySelector(".hero-visual");

if (heroVisual && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

heroVisual.addEventListener("mousemove", function(event) {
    const rect = heroVisual.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerY) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    heroVisual.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
});

heroVisual.addEventListener("mouseleave", function() {
    heroVisual.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
});

}

// *******************************************************************************************
// products data

const products = [
    {
        name: "Oil Control Cleanser",
        price: 18,
        skinType: "Oily Skin",
        image: "images/products/clean.png",
        badge: "NEW",
        category: "cleanser",
        description: "A gentle cleanser for oily skin."
    },

    {
        name: "Hydrating Cleanser",
        price: 18,
        skinType: "Normal & Dry Skin",
        image: "images/products/clean.png",
        badge: "NEW",
        category: "cleanser",
        description: "A gentle cleanser for normal and dry skin."
    }

             
    
];
// *************************************************************************************
// display products

const productsContainer = document.querySelector("#productsContainer");
const cartCount = document.querySelector(".cart-count");
let cartItems = JSON.parse(localStorage.getItem("shamimCart")) || [];
const cartIcon = document.querySelector(".cart-icon");
const cartPanel = document.querySelector("#cartPanel");
const cartItemsContainer = document.querySelector("#cartItems");

if (productsContainer) {
    products.forEach(function(product) {

    
    });

products.forEach(function(product) {
    const productCard = `<div class="product-card" data-category="${product.category}">
    <span class="product-badge">${product.badge}</span>

    <img src="${product.image}" alt="${product.name}" class="product-image">

    <h3>${product.name}</h3>

    <p class="product-price">${product.price}$</p>

    <button class="product-details-btn" type="button">View Details</button>

    <button class="add-cart-btn" type="button">

    <i class="bi bi-bag-plus"></i>Add to Cart</button>

    <div class="product-details" hidden>

    <p>${product.description}</p>

    <small>${product.skinType}</small>

    </div>
    </div>

    `;

    productsContainer.insertAdjacentHTML("beforeend", productCard);
});
}
// ********************************************************************************

productsContainer.addEventListener("click", function(event) {
    const button = event.target.closest(".product-details-btn");

    if (!button) return;
    const productCard = button.closest(".product-card");
    const productDetails = productCard.querySelector(".product-details");

    if (!productDetails) return;

    productDetails.hidden = !productDetails.hidden;

    button.textContent = productDetails.hidden ? "View Details" : "Hide Details";
});
// **************************************************************************************

// product category filter

// const categoryButtons = document.querySelectorAll(".products-category");
const categoryContainer = document.querySelector(".products-category");
const categoryButtons = categoryContainer.querySelectorAll("span");

console.log("HTML loaded:", document.readyState);
console.log("Category buttons:", categoryButtons.length);


categoryButtons.forEach(function(categoryButton) {
    categoryButton.addEventListener("click", function() {
        const selectedCategory = categoryButton.dataset.filter;

        categoryButtons.forEach(function(button) {
            button.classList.remove("category-active");
        });

        categoryButton.classList.add("category-active");
        const allProductCards = document.querySelectorAll("#productsContainer .product-card");

        allProductCards.forEach(function(productCard) {
            const productCategory = productCard.dataset.category;

            if (selectedCategory === "all" || productCategory === selectedCategory) {
                productCard.style.display = "";
            } else {
                productCard.style.display = "none";
            }
        });
    });
});
// **********************************************************************************
function updateCart() {

    cartItemsContainer.innerHTML = "";

    cartItems.forEach(function(item, index) {
        cartItemsContainer.innerHTML += `
        <div class="cart-item">
        <p>${item.name}</p>
        <span>${item.price}</span>
        <button class="remove-cart-item" data-index="${index}">Remove</button>
        </div>
        `;
    });

    // calculate total price
    
    const totalPrice = cartItems.reduce(function(total, item) {
            return total + parseFloat(item.price.replace("$", ""));
        }, 0);

        document.querySelector("#cartTotal").textContent = "$" + totalPrice;


        cartCount.textContent = cartItems.length;

        localStorage.setItem("shamimCart", JSON.stringify(cartItems));
    }

    updateCart();

    // add product to cart

productsContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("add-cart-btn")) {
        const productCard = event.target.closest(".product-card");

        const productName = productCard.querySelector("h3").textContent;
        const productPrice = productCard.querySelector(".product-price").textContent;

        cartItems.push({
            name: productName,
            price: productPrice
        });

        updateCart();

        console.log("Cart items:", cartItems);
  
    }
});

// remove products from cart
cartItemsContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-cart-item")) {
        const selectedIndex = Number(event.target.dataset.index);
        cartItems.splice(selectedIndex, 1);

        updateCart();
    }
});

// open and close cart panel

cartIcon.addEventListener("click", function(event) {
    event.preventDefault();
    console.log("Cart icon clicked");
    cartPanel.classList.toggle("cart-open");

    console.log("Panel classes:", cartPanel.className);
});
// ************************************************************************
// هشدار checkoutButton
const checkoutButton = document.querySelector(".checkout-btn");
checkoutButton.addEventListener("click", function() {
    if (cartItems.length === 0) {
        alert("Your cart is empty.");
    } else {
        alert("Thank you! Your order is being prepared.");
    }
});

// ********************************************************************************
// کارکرد گزینه X
const closeCartButton = document.querySelector(".close-cart");
closeCartButton.addEventListener("click", function() {
    cartPanel.classList.remove("cart-open");
});

document.addEventListener("click", function(event) {

    const clickedInsideCart = cartPanel.contains(event.target);
    const clickedCartIcon = cartIcon.contains(event.target);

    if(!clickedInsideCart && !clickedCartIcon) {

        cartPanel.classList.remove("cart-open");

    }
});