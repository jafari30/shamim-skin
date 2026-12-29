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
    },

    {
        name: "Hydrating Cleanser",
        price: 18,
        skinType: "Normal & Dry Skin",
        image: "images/products/clean.png",
        badge: "NEW",
        category: "cleanser",
        description: "A gentle cleanser for normal and dry skin."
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

let wishlistItems = JSON.parse(localStorage.getItem("shamimWishlist")) || [];

const wishlistCount = document.querySelector(".wishlist-count");
const wishlistIcon = document.querySelector(".wishlist-icon");
const wishlistPanel = document.querySelector("#wishlistPanel");
const wishlistItemsContainer = document.querySelector("#wishlistItems");
function updateWishlistCount() {
    wishlistCount.textContent = wishlistItems.length;
}

wishlistIcon.addEventListener("click", function(event) {
    event.preventDefault();
    renderWishlist();
    wishlistPanel.classList.toggle("wishlist-open");
});

const closeWishlist = document.querySelector(".close-wishlist");
closeWishlist.addEventListener("click", function() {
    wishlistPanel.classList.remove("wishlist-open");
});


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

    <button class="wishlist-btn" type="button">
      <i class="bi bi-heart"></i>
    </button>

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

        if (!item.quantity){
            item.quantity = 1;
        }
        cartItemsContainer.innerHTML += `
        <div class="cart-item">

        <img src="${item.image}" alt="${item.name}" class="cart-product-image">

        <div class="cart-item-info">
        <p>${item.name}</p>
        <span>${item.price}</span>

        <div class="cart-quantity">
        <button class="quantity-minus" data-index="${index}" type="button">-</button>
        <span>${item.quantity}</span>
        <button class="quantity-plus" data-index="${index}" type="button">+</button>
        </div>
        
        <button class="remove-cart-item" data-index="${index}">Remove</button>
        </div>
        </div>
        `;
    });

    // calculate total price
    
    const totalPrice = cartItems.reduce(function(total, item) {
        const price = parseFloat(item.price.replace(/[^0-9]/g, ""));
            return total + (price * item.quantity);
        }, 0);

        document.querySelector("#cartTotal").textContent = "$" + totalPrice;

        const totalQuantity = cartItems.reduce(function(total, item) {
            return total + item.quantity;
        }, 0);


        cartCount.textContent = totalQuantity;

        localStorage.setItem("shamimCart", JSON.stringify(cartItems));
    }

    updateCart();

    // add product to cart

productsContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("add-cart-btn")) {
        const productCard = event.target.closest(".product-card");

        const productName = productCard.querySelector("h3").textContent;
        const productPrice = productCard.querySelector(".product-price").textContent;
        const productImage = productCard.querySelector("img").src;

        const existingProduct  = cartItems.find(function(item) {
            return item.name === productName;
        });
        if (existingProduct) {
            existingProduct.quantity++;
        } else {

            cartItems.push({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }


        updateCart();

        console.log("Cart items:", cartItems);
  
    }
});

// remove products from cart
cartItemsContainer.addEventListener("click", function(event) {
    event.stopPropagation();

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
        
    }

    const selectedIndex = Number(clickedButton.dataset.index);

    if (Number.isNaN(selectedIndex) || !cartItems[selectedIndex]) {
        return;
    }

    if (clickedButton.classList.contains("quantity-plus")) {

        cartItems[selectedIndex].quantity++;

        updateCart();

    }

    else if (clickedButton.classList.contains("quantity-minus")) {

        if (cartItems[selectedIndex].quantity > 1) {
            cartItems[selectedIndex].quantity--;
        } else {
            cartItems.splice(selectedIndex, 1);
        }

        updateCart();
    }

    else if (clickedButton.classList.contains("remove-cart-item")) {
        cartItems.splice(selectedIndex, 1);

        updateCart();
    }

});
// تا اینجا

       
// open and close cart panel

cartIcon.addEventListener("click", function(event) {
    event.preventDefault();
    console.log("Cart icon clicked");
    cartPanel.classList.toggle("cart-open");

    console.log("Panel classes:", cartPanel.className);
});
// ************************************************************************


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

// ***************************************************************************************


productsContainer.addEventListener("click", function(event) {
    const wishlistButton = event.target.closest(".wishlist-btn");
   

    if (wishlistButton) {
        wishlistButton.classList.toggle("active");

        const heartIcon = wishlistButton.querySelector("i");
        const productCard = wishlistButton.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent

        if (wishlistButton.classList.contains("active")) {
            heartIcon.classList.remove("bi-heart");
            heartIcon.classList.add("bi-heart-fill");
            wishlistItems.push(productName);
        } else {
            heartIcon.classList.remove("bi-heart-fill");
            heartIcon.classList.add("bi-heart");

            wishlistItems = wishlistItems.filter(function(item) {
                return item !== productName
            });
        }

        localStorage.setItem("shamimWishlist", JSON.stringify(wishlistItems)
    );

    updateWishlistCount();
    }
});

document.querySelectorAll(".product-card").forEach(function(productCard) {
    const productName = productCard.querySelector("h3").textContent;

    if (wishlistItems.includes(productName)) {
        const wishlistButton = productCard.querySelector(".wishlist-btn");

        wishlistButton.classList.add("active");
        const heartIcon = wishlistButton.querySelector("i");
        heartIcon.classList.remove("bi-heart");
        heartIcon.classList.add("bi-heart-fill");
    }
});

updateWishlistCount();

function renderWishlist() {
    wishlistItemsContainer.innerHTML = "";
    if (wishlistItems.length === 0) {
        wishlistItemsContainer.innerHTML = `
        <p class="empty-wishlist">Your wishlist is empty.</p>

        `;

        return;
    }

    document.querySelectorAll(".product-card").forEach(function(productCard) {
        const productName = productCard.querySelector("h3").textContent;

        if (wishlistItems.includes(productName)) {
            const productPrice = productCard.querySelector(".product-price").textContent;
            const productImage = productCard.querySelector("img").src;
            const wishlistProduct = document.createElement("div");

            wishlistProduct.classList.add("wishlist-product");

            wishlistProduct.innerHTML = `
              <img src="${productImage}" alt="${productName}">
            <div class="wishlist-product-info">
              <h4>${productName}</h4>
              <p>${productPrice}</p>
            </div>
            <button class="remove-wishlist-btn" data-name="${productName}">
              <i class="bi bi-trash3"></i>
            </button>

            `;

            wishlistItemsContainer.appendChild(wishlistProduct);
        }
    });
}

wishlistItemsContainer.addEventListener("click", function(event) {
    const removeButton = event.target.closest(".remove-wishlist-btn");

    if (!removeButton) {
        return;
    }

    const productName = removeButton.dataset.name;
    const productCards = document.querySelectorAll(".product-card");
    productCards.forEach(function(productCard) {
        const name = productCard.querySelector("h3").textContent;

        if (name === productName) {
            const wishlistButton = productCard.querySelector(".wishlist-btn");
            wishlistButton.classList.remove("active");
            const hearIcon = wishlistButton.querySelector("i");

            hearIcon.classList.remove("bi-hear-fill");
            hearIcon.classList.add("bi-heart");
        }
    });

    wishlistItems = wishlistItems.filter(function(item) {
        return item !== productName;
    });

    localStorage.setItem("shamimWishlist", JSON.stringify(wishlistItems));

    updateWishlistCount();
    renderWishlist();
});

// ********************************************************************************************************

// checkout panel 
const checkoutButton = document.querySelector(".checkout-btn");
const checkoutPanel = document.querySelector("#checkoutPanel");
const closeCheckout = document.querySelector(".close-checkout");
const backToCartButton = document.querySelector(".back-to-cart-btn");

checkoutButton.addEventListener("click", function() {

    if (cartItems.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    

    const checkoutItemsContainer = document.querySelector("#checkoutItems");
    checkoutItemsContainer.innerHTML = "";
    cartItems.forEach(function(item) {
        checkoutItemsContainer.innerHTML += `
        <div class="checkout-summary-item">
        <div class="checkout-summary-info">
        <strong>${item.name}</strong>
        <span>Quantity:${item.quantity}</span>
        <span>Unit price:${item.price}</span>
        </div>

        <span class="checkout-summary-price">$${parseFloat(item.price.replace(/[^0-9.]/g, "")) * item.quantity}</span>
        </div>
        `;
    });


    document.querySelector("#checkoutTotal").textContent = document.querySelector("#cartTotal").textContent;
    checkoutPanel.classList.add("checkout-open");
    console.log(checkoutPanel.className);

    cartPanel.classList.remove("cart-open");
});

backToCartButton.addEventListener("click", function(event) {
    event.stopPropagation();
        checkoutPanel.classList.remove("checkout-open");
        cartPanel.classList.add("cart-open");
    });

closeCheckout.addEventListener("click", function() {
    checkoutPanel.classList.remove("checkout-open");
});

const checkoutForm = document.querySelector("#checkoutForm");

const orderSuccess = document.querySelector("#orderSuccess");
const orderSuccessClose = document.querySelector(".order-success-close");
const successOverlay = document.querySelector("#successOverlay");

function closeOrderSuccess() {
    orderSuccess.classList.remove("show-success");
    successOverlay.classList.remove("show-overlay");
}

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.querySelector("#checkoutName").value.trim();
    const customerAddress = document.querySelector("#checkoutAddress").value.trim();
    const customerEmail = document.querySelector("#checkoutEmail").value.trim();

    if (customerName === "" || customerAddress === "" || customerEmail === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
        alert("Please enter your a valid email address");
        return;
    }

    orderSuccess.classList.add("show-success");
    successOverlay.classList.add("show-overlay");

    
    cartItems.length = 0;

    updateCart();

    checkoutForm.reset();
    checkoutPanel.classList.remove("checkout-open");
    
});

orderSuccessClose.addEventListener("click", function() {
    closeOrderSuccess();
});

successOverlay.addEventListener("click", function() {
    closeOrderSuccess();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeOrderSuccess();
    }
});