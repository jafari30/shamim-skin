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
// product

const productButtons = document.querySelectorAll(".product-details-btn");
productButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const productCard = button.closest(".product-card");
        const productDetails = productCard.querySelector(".product-details");

        if (!productDetails) {
            return;
        }

        productDetails.hidden = ! productDetails.hidden;

        if (productDetails.hidden) {
            button.textContent = "View Details";
        } else {
            button.textContent = "Hide Details"
        }

    });
});