function goToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

function goHome() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.onscroll = function () {
    let btn = document.getElementById("topBtn");
    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function showTypeProducts(type) {
    const allSections = document.querySelectorAll(".product-section");

    allSections.forEach(section => {
        section.style.display = "block";

        const products = section.querySelectorAll(".product-card-item");

        products.forEach(product => {
            if (product.getAttribute("data-type") === type) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });

    const firstVisibleSection = document.querySelector(".product-section");
    if (firstVisibleSection) {
        firstVisibleSection.scrollIntoView({ behavior: "smooth" });
    }
}

/* ================= ADD TO CART ================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCart() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "₹0";
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h6>${item.name}</h6>
                    <p>₹${item.price}</p>
                    <div class="qty-box">
                        <button onclick="changeQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
        `;
    });

    cartTotal.textContent = `₹${total}`;
    updateCartCount();
    saveCart();
}

function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });
    }

    renderCart();
    alert(name + " added to cart!");
}

function changeQuantity(id, change) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", function () {
            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = this.dataset.price;
            const image = this.dataset.image;

            addToCart(id, name, price, image);
        });
    });

    renderCart();
});
function applyFilters() {

    let searchText = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll(".product-card-item");

    products.forEach(product => {

        let type = product.dataset.type;
        let gender = product.dataset.gender;
        let brand = product.dataset.brand;
        let text = product.innerText.toLowerCase();

        let show = true;

        // Existing filters
        if (filters.type !== "all" && filters.type !== type) show = false;
        if (filters.gender !== "all" && filters.gender !== gender) show = false;
        if (filters.brand !== "all" && filters.brand !== brand) show = false;

        // Search filter
        if (!text.includes(searchText)) show = false;

        product.style.display = show ? "block" : "none";
    });
}
