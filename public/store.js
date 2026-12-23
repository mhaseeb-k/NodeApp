const products = [
    { id: 1, name: "Sunday Stoneware Mug", category: "Home", price: 28, badge: "BEST LOVED", image: "photo-1514228742587-6b1558fcca3d", alt: "Hand-thrown ceramic mug" },
    { id: 2, name: "The Everyday Tote", category: "Accessories", price: 42, badge: "MADE TO GO", image: "photo-1590874103328-eac38a683ce7", alt: "Natural canvas everyday tote" },
    { id: 3, name: "Quiet Hours Candle", category: "Living", price: 34, badge: "", image: "photo-1603006905003-be475563bc59", alt: "Scented candle in a glass jar" },
    { id: 4, name: "Soft Form Catchall", category: "Home", price: 24, badge: "", image: "photo-1610701596007-11502861dcfa", alt: "Sculptural ceramic catchall dish" },
    { id: 5, name: "Market Day Basket", category: "Accessories", price: 56, badge: "SMALL BATCH", image: "photo-1590736969955-71cc94901144", alt: "Woven market basket" },
    { id: 6, name: "Little Ritual Incense", category: "Living", price: 18, badge: "", image: "photo-1608571423902-eed4a5ad8108", alt: "Minimal incense and home fragrance" },
    { id: 7, name: "Daybreak Linen Throw", category: "Home", price: 88, badge: "NEW", image: "photo-1600210492486-724fe5c67fb0", alt: "Textured neutral linen throw" },
    { id: 8, name: "Pocket Notes Set", category: "Accessories", price: 16, badge: "", image: "photo-1544816155-12df9643f363", alt: "Simple pocket notebooks" }
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const grid = document.querySelector("#product-grid");
const cart = new Map();
let activeCategory = "All";
let toastTimer;

function productImage(product, width = 700) {
    return `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=${width}&q=80`;
}

function renderProducts() {
    const query = document.querySelector("#product-search").value.trim().toLowerCase();
    const sort = document.querySelector("#sort-products").value;
    let visibleProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    if (sort === "low") visibleProducts = visibleProducts.sort((a, b) => a.price - b.price);
    if (sort === "high") visibleProducts = visibleProducts.sort((a, b) => b.price - a.price);

    grid.innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img class="product-image" src="${productImage(product)}" alt="${product.alt}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                <button class="favorite-button" type="button" aria-label="Add ${product.name} to favorites" aria-pressed="false">♡</button>
                <button class="quick-add" type="button" data-add="${product.id}">Add to bag — ${money.format(product.price)}</button>
            </div>
            <div class="product-meta"><h3 class="product-name">${product.name}</h3><p class="product-price">${money.format(product.price)}</p></div>
            <p class="product-category">${product.category}</p>
        </article>
    `).join("");
    document.querySelector(".results-count").textContent = `${visibleProducts.length} thoughtful finds`;
    document.querySelector("#empty-results").hidden = visibleProducts.length > 0;
    grid.hidden = visibleProducts.length === 0;
}

function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function updateCart() {
    const cartItems = document.querySelector("#cart-items");
    const entries = Array.from(cart.values());
    const itemCount = entries.reduce((sum, item) => sum + item.quantity, 0);
    const total = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    document.querySelector(".bag-count").textContent = itemCount;
    document.querySelector(".drawer-count").textContent = `(${itemCount})`;
    document.querySelector("#cart-empty").hidden = entries.length > 0;
    document.querySelector("#cart-summary").hidden = entries.length === 0;
    document.querySelector("#shipping-remaining").textContent = money.format(Math.max(0, 75 - total));
    document.querySelector("#cart-subtotal").textContent = money.format(total);
    cartItems.innerHTML = entries.map(({ product, quantity }) => `
        <article class="cart-line">
            <img src="${productImage(product, 180)}" alt="">
            <div>
                <h3>${product.name}</h3><p>${money.format(product.price)}</p>
                <div class="quantity-control" aria-label="${product.name} quantity">
                    <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
                    <span>${quantity}</span>
                    <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button>
                </div>
            </div>
            <p class="line-price">${money.format(product.price * quantity)}</p>
        </article>
    `).join("");
}

function setDrawerOpen(open) {
    const drawer = document.querySelector("#cart-drawer");
    const backdrop = document.querySelector("#drawer-backdrop");
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) document.querySelector(".close-drawer").focus();
}

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("studio-supply-theme");

function setTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggle.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    themeToggle.title = `Switch to ${isDark ? "light" : "dark"} theme`;
}

setTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(theme);
    localStorage.setItem("studio-supply-theme", theme);
});

document.querySelector("#product-grid").addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
        const product = products.find((item) => item.id === Number(addButton.dataset.add));
        const existing = cart.get(product.id);
        cart.set(product.id, { product, quantity: existing ? existing.quantity + 1 : 1 });
        updateCart();
        showToast(`${product.name} added to your bag`);
        return;
    }

    const favorite = event.target.closest(".favorite-button");
    if (favorite) {
        const isFavorite = favorite.getAttribute("aria-pressed") !== "true";
        favorite.setAttribute("aria-pressed", String(isFavorite));
        favorite.textContent = isFavorite ? "♥" : "♡";
        favorite.setAttribute("aria-label", `${isFavorite ? "Remove" : "Add"} ${favorite.closest(".product-card").querySelector(".product-name").textContent} ${isFavorite ? "from" : "to"} favorites`);
    }
});

document.querySelector("#cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-quantity]");
    if (!button) return;
    const id = Number(button.dataset.quantity);
    const item = cart.get(id);
    item.quantity += Number(button.dataset.change);
    if (item.quantity <= 0) cart.delete(id);
    updateCart();
});

document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        document.querySelectorAll(".filter-chip").forEach((chip) => {
            const selected = chip === button;
            chip.classList.toggle("is-active", selected);
            chip.setAttribute("aria-pressed", String(selected));
        });
        renderProducts();
    });
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", () => {
        activeCategory = link.dataset.navCategory;
        const matchingChip = document.querySelector(`[data-category="${activeCategory}"]`);
        matchingChip.click();
        document.querySelector(".main-nav").classList.remove("is-open");
    });
});

document.querySelector("#product-search").addEventListener("input", renderProducts);
document.querySelector("#sort-products").addEventListener("change", renderProducts);
document.querySelector("#clear-search").addEventListener("click", () => {
    document.querySelector("#product-search").value = "";
    document.querySelector("#product-search").focus();
    renderProducts();
});
document.querySelector(".search-toggle").addEventListener("click", () => {
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
    document.querySelector("#product-search").focus({ preventScroll: true });
});
document.querySelector(".bag-button").addEventListener("click", () => setDrawerOpen(true));
document.querySelector(".close-drawer").addEventListener("click", () => setDrawerOpen(false));
document.querySelector("#drawer-backdrop").addEventListener("click", () => setDrawerOpen(false));
document.querySelector(".continue-shopping").addEventListener("click", () => setDrawerOpen(false));
document.querySelector(".checkout-button").addEventListener("click", () => showToast("Checkout is a demo — your bag is saved right here."));
document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const nav = document.querySelector(".main-nav");
    const open = nav.classList.toggle("is-open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector(".newsletter-message").textContent = "You’re on the list. Keep an eye on your inbox!";
    event.currentTarget.reset();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDrawerOpen(false);
});

renderProducts();
updateCart();
