"use strict";
// Ruth Awam - Capstone Project
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}
const name = "Ada";
let labsCompleted = 6;
let isEnrolled = true;
labsCompleted = labsCompleted + 1;
console.log(`${name} has completed ${labsCompleted} labs.`);
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const themeBtn = document.querySelector("#theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
const goals = [
    "This term, I want to learn how to build beautiful user interfaces.",
    "This term, I want to learn how to build a landing page.",
    "This term, I want to gain proficient HTML & CSS skills."
];
const goalsList = document.querySelector("#goals-list");
goals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
});
const likeMessage = document.querySelector("#like-message");
function updateLikeDisplay(count) {
    likeCount.textContent = `${count} likes`;
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        likeCount.textContent = `${this.likes} likes`;
    }
};
LikeCounter.render(); // show the saved count immediately on load
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
getGreetingAfterDelay().then(function (message) {
    console.log(message);
});
async function showGreeting() {
    const message = await getGreetingAfterDelay();
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = await response.json();
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
factBtn.addEventListener("click", loadFact);
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        locationDisplay.textContent =
            "Geolocation isn't supported.";
        return;
    }
    navigator.geolocation.getCurrentPosition(function (position) {
        const here = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
        };
        locationDisplay.textContent =
            `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
    }, function (error) {
        locationDisplay.textContent =
            "Location access was denied.";
        console.warn(error);
    });
});
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
const someCatFact = { fact: "Some cats are friendly.", length: 23 };
saveToStorage("likes1", 5);
saveToStorage("lastFact", someCatFact);
const savedNumber = loadFromStorage("likes1");
const savedFact = loadFromStorage("lastFact");
console.log(savedNumber, savedFact);
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7)); // "7 likes"
console.log(formatLikes("7")); // "7 likes"
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
applyStoredTheme();
function demoPartialLocation() {
    const empty = {};
    console.log("PartialLocation with no properties at all is valid:", empty);
}
function demoFixedLocation() {
    const fixed = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    console.log("FixedLocation value (readonly):", fixed.latitude, fixed.longitude, fixed.accuracy);
    // uncomment the line below, then run npx tsc, to produce your
    // required screenshot:
    // fixed.latitude = 50;
}
demoPartialLocation();
demoFixedLocation();
// Use real ids and prices from https://dummyjson.com/products
const demoOverrides = {
    1: { onSale: true, salePrice: 7.99 },
    3: { inStock: false },
};
let products = [];
let cart = [];
const productGrid = document.querySelector("#product-grid");
const productsStatus = document.querySelector("#products-status");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");
const cartItemsList = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector("#cart-count");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutBtn = document.querySelector("#checkout-btn");
const checkoutMessage = document.querySelector("#checkout-message");
// ---------- helpers ----------
function getPrice(product) {
    return product.onSale && product.salePrice !== undefined ? product.salePrice : product.price;
}
function money(value) {
    return `$${value.toFixed(2)}`;
}
function getCartTotals() {
    let count = 0;
    let total = 0;
    cart.forEach(function (item) {
        count += item.quantity;
        total += getPrice(item.product) * item.quantity;
    });
    return { count, total };
}
// ---------- fetching (Part 1) ----------
async function loadProducts() {
    console.count("loadProducts");
    productsStatus.textContent = "Loading products…";
    productGrid.innerHTML = "";
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok)
            throw new Error("Bad response");
        const data = await response.json();
        products = data.products.map(function (item) {
            const overrides = demoOverrides[item.id] || {};
            return {
                id: item.id, name: item.title, price: item.price, category: item.category,
                inStock: true, onSale: false, ...overrides,
            };
        });
        productsStatus.textContent = "";
        fillCategoryOptions();
        applyFiltersAndSort();
    }
    catch (error) {
        productsStatus.textContent =
            "Sorry, we couldn't load products right now. Please check your connection and try again.";
        console.error(error);
    }
}
// ---------- filtering & sorting (no re-fetch) ----------
function fillCategoryOptions() {
    const categories = [];
    products.forEach(function (p) {
        if (categories.indexOf(p.category) === -1)
            categories.push(p.category);
    });
    categories.forEach(function (category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}
function applyFiltersAndSort() {
    const category = categoryFilter.value;
    const sort = sortSelect.value;
    // filter() returns a NEW array, so sorting it never scrambles `products`
    const list = products.filter(function (p) {
        return category === "all" || p.category === category;
    });
    if (sort === "low-high") {
        list.sort(function (a, b) { return getPrice(a) - getPrice(b); });
    }
    else if (sort === "high-low") {
        list.sort(function (a, b) { return getPrice(b) - getPrice(a); });
    }
    render(list); // the ONE place cards get drawn
}
categoryFilter.addEventListener("change", applyFiltersAndSort);
sortSelect.addEventListener("change", applyFiltersAndSort);
// ---------- rendering cards ----------
function render(list) {
    console.count("render (product grid)");
    productGrid.innerHTML = "";
    if (list.length === 0) {
        productsStatus.textContent = "No products match this filter.";
        return;
    }
    productsStatus.textContent = "";
    list.forEach(function (product) {
        const card = document.createElement("article");
        card.className = "product-card";
        if (!product.inStock)
            card.classList.add("out-of-stock");
        // badges (position: absolute inside the position: relative card)
        if (product.onSale) {
            const badge = document.createElement("span");
            badge.className = "card-badge sale";
            badge.textContent = "Sale";
            card.appendChild(badge);
        }
        if (!product.inStock) {
            const badge = document.createElement("span");
            badge.className = "card-badge out";
            badge.textContent = "Out of Stock";
            card.appendChild(badge);
        }
        const title = document.createElement("h3");
        title.textContent = product.name;
        const category = document.createElement("p");
        category.className = "category";
        category.textContent = product.category;
        const price = document.createElement("p");
        if (product.onSale && product.salePrice !== undefined) {
            const oldPrice = document.createElement("span");
            oldPrice.className = "old-price";
            oldPrice.textContent = money(product.price);
            const newPrice = document.createElement("span");
            newPrice.className = "sale-price";
            newPrice.textContent = money(product.salePrice);
            price.append(oldPrice, newPrice);
        }
        else {
            price.textContent = money(product.price);
        }
        const stock = document.createElement("p");
        stock.className = product.inStock ? "stock-in" : "stock-out";
        stock.textContent = product.inStock ? "In Stock" : "Out of Stock";
        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = product.inStock ? "Add to Cart" : "Unavailable";
        button.disabled = !product.inStock;
        button.addEventListener("click", function () {
            addToCart(product);
        });
        card.append(title, category, price, stock, button);
        productGrid.appendChild(card);
    });
}
// ---------- cart ----------
function addToCart(product) {
    if (!product.inStock)
        return; // safety check even though the button is disabled
    const existing = cart.find(function (item) { return item.product.id === product.id; });
    if (existing) {
        existing.quantity += 1; // no duplicate entries
    }
    else {
        cart.push({ product: product, quantity: 1 });
    }
    renderCart();
}
function decreaseQuantity(productId) {
    const item = cart.find(function (i) { return i.product.id === productId; });
    if (!item)
        return;
    item.quantity -= 1;
    if (item.quantity <= 0) {
        cart = cart.filter(function (i) { return i.product.id !== productId; });
    }
    renderCart();
}
function renderCart() {
    console.count("renderCart");
    cartItemsList.innerHTML = "";
    cart.forEach(function (item) {
        const subtotal = getPrice(item.product) * item.quantity;
        const li = document.createElement("li");
        li.className = "cart-item";
        const info = document.createElement("span");
        info.textContent = `${item.product.name} × ${item.quantity} — ${money(subtotal)}`;
        const minus = document.createElement("button");
        minus.className = "qty-btn";
        minus.textContent = "−";
        minus.setAttribute("aria-label", `Remove one ${item.product.name}`);
        minus.addEventListener("click", function () {
            decreaseQuantity(item.product.id);
        });
        li.append(info, minus);
        cartItemsList.appendChild(li);
    });
    const totals = getCartTotals();
    const isEmpty = cart.length === 0;
    cartEmpty.hidden = !isEmpty;
    cartTotal.textContent = `Total: ${money(totals.total)}`;
    cartCount.textContent = String(totals.count);
    checkoutBtn.disabled = isEmpty;
}
// ---------- checkout ----------
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault(); // no page reload
    if (cart.length === 0) {
        checkoutMessage.textContent = "Your cart is empty. Add something before checking out.";
        return;
    }
    const customerName = document.querySelector("#checkout-name").value.trim();
    const email = document.querySelector("#checkout-email").value.trim();
    const address = document.querySelector("#checkout-address").value.trim();
    if (!customerName || !email || !address) {
        checkoutMessage.textContent = "Please fill in your name, email, and shipping address.";
        return;
    }
    const totals = getCartTotals();
    checkoutMessage.textContent =
        `Thanks, ${customerName}! Your order of ${totals.count} item(s) totaling ${money(totals.total)} has been placed.`;
    cart = [];
    renderCart();
    checkoutForm.reset();
});
// ---------- start ----------
renderCart(); // shows "Your cart is empty." right away
loadProducts();
