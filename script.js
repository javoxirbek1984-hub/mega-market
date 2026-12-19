const products = [
    {
        id: 1,
        title: "CyberMouse Pro X Superlight",
        category: "tech",
        categoryName: "Электроника",
        priceUSD: 89,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.9wYRJF0D-wOVPre9H9ty4wHaHa%3Fr%3D0%26pid%3DApi&sp=1797683742T583a2d47ea40f0b555217ff12b954140f42dd02b2d94f452ab6c96345febee03",
        desc: "Ультралегкая игровая мышь весом 58 г, сенсор 26000 DPI и гибкий кабель без задержек."
    },
    {
        id: 2,
        title: "Keychron Low-Profile K3",
        category: "tech",
        categoryName: "Электроника",
        priceUSD: 115,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.0PeGlOl7qw5RTQFqKKryxAHaF7%3Fr%3D0%26pid%3DApi&sp=1797683777Te6d3f4a13fe290cfd5c9c004bd73b2e94efbfa1ca201732db973b5e755cc7678",
        desc: "Низкопрофильная механическая клавиатура для быстрой печати и игр. Алюминиевый корпус."
    },
    {
        id: 3,
        title: "Худи Oversize Street Black",
        category: "clothes",
        categoryName: "Одежда",
        priceUSD: 45,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.mJLBSdsqYBGctNrfdu3_8wHaHa%3Fr%3D0%26pid%3DApi&sp=1797683798Tb4390123c40a17c620a278d10ace0a7d9fa8a8c6c42d1f51405ddf8a62dfcf0e",
        desc: "Плотный хлопок 420 г/м², свободный крой, не скатывается после стирки."
    },
    {
        id: 4,
        title: "Куртка Windbreaker Tech",
        category: "clothes",
        categoryName: "Одежда",
        priceUSD: 78,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.kWdrOkOu-ZdSGNTfUbm0ngHaHa%3Fr%3D0%26pid%3DApi&sp=1797683846T43f029f558fe8b5e8667375b56b010c2ae2958916d4e146cc85f53854db07d5e",
        desc: "Ветро- и влагозащитная куртка для города и путешествий с дышащей мембраной."
    },
    {
        id: 5,
        title: "Кроссовки Air Runner Max",
        category: "sneakers",
        categoryName: "Кроссовки",
        priceUSD: 120,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.dTtmsVgvzEFi-RWEwYjJRwHaHa%3Fr%3D0%26pid%3DApi&sp=1797683870Te8c567a5690b61572db51e96d549ef7906a5f88af7ab3e69c5d0443061385a1a",
        desc: "Легкие беговые и повседневные кроссовки с амортизирующей подошвой."
    },
    {
        id: 6,
        title: "Кроссовки Urban Court White",
        category: "sneakers",
        categoryName: "Кроссовки",
        priceUSD: 95,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.k8_US4yU7QYZyxDy8QrI9gHaDJ%3Fr%3D0%26pid%3DApi&sp=1797683899T333949062d4f4c23a8d2531f4048e80df789121c2e8e8e6cb34edaef03c59b44",
        desc: "Классические кожаные кеды на каждый день. Износостойкая резина."
    },
    {
        id: 7,
        title: "Видеорегистратор 4K DashCam",
        category: "auto",
        categoryName: "Автотовары",
        priceUSD: 85,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.52M1RQI0fclYYaW8r-dZjwHaF7%3Fr%3D0%26pid%3DApi&sp=1797683923T02105d4ecac4079621f5342f1bb849330852f10e6069ae436a270bbb73054fe7",
        desc: "Съемка в 4K, ночное видение, датчик удара и управление через Wi-Fi со смартфона."
    },
    {
        id: 8,
        title: "Автокомпрессор Turbo Air",
        category: "auto",
        categoryName: "Автотовары",
        priceUSD: 40,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.uv-RCO2YcBV4tlvsD7e_IQHaGd%3Fr%3D0%26pid%3DApi&sp=1797683954Tb80a9c9760015a2c72ed8fa0412934a030bf7b4c7be1d92bb3de56c1c02cf525",
        desc: "Цифровой манометр, автостоп при достижении нужного давления, встроенный фонарик."
    },
    {
        id: 9,
        title: "Комбо Бургер + Картофель Фри",
        category: "food",
        categoryName: "Еда",
        priceUSD: 12,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.R5DKR-3CcHjVuEa2t1JlaQHaEK%3Fr%3D0%26pid%3DApi&sp=1797683972T93c2fe36e5e81f7f48b055be071f1e128d1a83d164b15065bdfa8c4e8be6f645",
        desc: "Сочная котлета из мраморной говядины, сыр чеддер, фирменный соус и хрустящий картофель."
    },
    {
        id: 10,
        title: "Пицца Пепперони 35 см",
        category: "food",
        categoryName: "Еда",
        priceUSD: 15,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.vMsbmnk8dyBiT-QcmfDrqwHaGa%3Fr%3D0%26pid%3DApi&sp=1797683996T9af9082d37a2cfa464878730334e2c8e5a1cdab9332cadec7c4d878333aebe83",
        desc: "Тонкое хрустящее тесто, моцарелла, пикантная пепперони и томатный соус."
    }
];

const currencyRates = {
    USD: { rate: 1, symbol: "$" },
    UZS: { rate: 12800, symbol: "сум" },
    RUB: { rate: 92, symbol: "₽" }
};

const promoCodes = {
    SALE10: 10,
    CYBER20: 20
};

function loadJSON(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : fallback;
    } catch {
        return fallback;
    }
}

let currentCurrency = localStorage.getItem("megaCurrency") || "USD";
if (!currencyRates[currentCurrency]) currentCurrency = "USD";

let cart = loadJSON("megaCart", []);
let favorites = loadJSON("megaFavs", []);
let currentCategory = "all";
let searchQuery = "";
let sortType = "default";
let discountPercent = 0;

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const currencySelect = document.getElementById("currencySelect");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const categoryButtons = document.querySelectorAll(".cat-btn");
const favFilterBtn = document.getElementById("favFilterBtn");
const favCount = document.getElementById("favCount");

const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoMessage = document.getElementById("promoMessage");
const discountRow = document.getElementById("discountRow");
const discountAmount = document.getElementById("discountAmount");

const productModal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");

const checkoutModal = document.getElementById("checkoutModal");
const openCheckoutBtn = document.getElementById("openCheckoutBtn");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutFinalTotal = document.getElementById("checkoutFinalTotal");

function formatPrice(usdAmount) {
    const { rate, symbol } = currencyRates[currentCurrency];
    const converted = Math.round(usdAmount * rate);
    return `${converted.toLocaleString("ru-RU")} ${symbol}`;
}

/* Тема */

if (localStorage.getItem("megaTheme") === "light") {
    document.body.classList.add("light-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙";
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        themeToggleBtn.textContent = isLight ? "🌙" : "☀️";
        localStorage.setItem("megaTheme", isLight ? "light" : "dark");
    });
}

/* Валюта */

if (currencySelect) {
    currencySelect.value = currentCurrency;

    currencySelect.addEventListener("change", (event) => {
        currentCurrency = event.target.value;
        localStorage.setItem("megaCurrency", currentCurrency);
        renderProducts();
        renderCart();

        if (checkoutModal && checkoutModal.classList.contains("open")) {
            updateCheckoutTotal();
        }
    });
}

/* Категории, поиск и сортировка */

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        categoryButtons.forEach((item) => item.classList.remove("active"));
        if (favFilterBtn) favFilterBtn.classList.remove("active");

        button.classList.add("active");
        currentCategory = button.dataset.category;
        renderProducts();
    });
});

if (favFilterBtn) {
    favFilterBtn.addEventListener("click", () => {
        categoryButtons.forEach((button) => button.classList.remove("active"));
        favFilterBtn.classList.add("active");
        currentCategory = "favorites";
        renderProducts();
    });
}

if (searchInput) {
    searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderProducts();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", (event) => {
        sortType = event.target.value;
        renderProducts();
    });
}

/* Избранное */

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((favoriteId) => favoriteId !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("megaFavs", JSON.stringify(favorites));
    updateFavCount();
    renderProducts();
}

function updateFavCount() {
    if (favCount) favCount.textContent = favorites.length;
}

/* Каталог */

function renderProducts() {
    if (!productsGrid) return;

    const query = searchQuery.trim().toLowerCase();

    let filtered = products.filter((product) => {
        const matchesCategory =
            currentCategory === "all" ||
            (currentCategory === "favorites"
                ? favorites.includes(product.id)
                : product.category === currentCategory);

        const matchesSearch =
            product.title.toLowerCase().includes(query) ||
            product.desc.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    if (sortType === "price-asc") {
        filtered.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortType === "price-desc") {
        filtered.sort((a, b) => b.priceUSD - a.priceUSD);
    }

    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
        productsGrid.innerHTML =
            '<p style="color:var(--text-muted); grid-column:1/-1; text-align:center; padding:40px 0;">Товары не найдены</p>';
        return;
    }

    filtered.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";

        const favoriteButton = document.createElement("button");
        favoriteButton.className = "fav-card-btn";
        favoriteButton.title = "В избранное";
        favoriteButton.textContent = favorites.includes(product.id) ? "❤️" : "🤍";
        favoriteButton.addEventListener("click", () => toggleFavorite(product.id));

        const image = document.createElement("img");
        image.src = product.img;
        image.alt = product.title;
        image.className = "product-img";
        image.addEventListener("click", () => openModal(product.id));

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("span");
        category.className = "product-cat";
        category.textContent = product.categoryName;

        const title = document.createElement("h3");
        title.className = "product-title";
        title.textContent = product.title;
        title.addEventListener("click", () => openModal(product.id));

        const description = document.createElement("p");
        description.className = "product-desc";
        description.textContent = product.desc;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.priceUSD);

        const addButton = document.createElement("button");
        addButton.className = "add-btn";
        addButton.textContent = "В корзину";
        addButton.addEventListener("click", () => addToCart(product.id));

        bottom.append(price, addButton);
        info.append(category, title, description, bottom);
        card.append(favoriteButton, image, info);
        productsGrid.appendChild(card);
    });
}

/* Окно товара */

function openModal(id) {
    const product = products.find((item) => item.id === id);
    if (!product || !productModal || !modalBody) return;

    modalBody.innerHTML = "";

    const image = document.createElement("img");
    image.src = product.img;
    image.alt = product.title;

    const info = document.createElement("div");
    info.className = "modal-info";

    const category = document.createElement("span");
    category.className = "product-cat";
    category.textContent = product.categoryName;

    const title = document.createElement("h2");
    title.textContent = product.title;

    const description = document.createElement("p");
    description.textContent = product.desc;

    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent = formatPrice(product.priceUSD);

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.textContent = "В корзину";
    addButton.addEventListener("click", () => {
        addToCart(product.id);
        closeModal();
    });

    info.append(category, title, description, price, addButton);
    modalBody.append(image, info);
    productModal.classList.add("open");
}

function closeModal() {
    if (productModal) productModal.classList.remove("open");
}

if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

if (productModal) {
    productModal.addEventListener("click", (event) => {
        if (event.target === productModal) closeModal();
    });
}

/* Корзина */

function saveCart() {
    localStorage.setItem("megaCart", JSON.stringify(cart));
}

function addToCart(id) {
    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id, qty: 1 });
    }

    saveCart();
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find((cartItem) => cartItem.id === id);
    if (!item) return;

    item.qty += delta;

    if (item.qty <= 0) {
        cart = cart.filter((cartItem) => cartItem.id !== id);
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
}

function getSubtotalUSD() {
    return cart.reduce((sum, item) => {
        const product = products.find((productItem) => productItem.id === item.id);
        return product ? sum + product.priceUSD * item.qty : sum;
    }, 0);
}

function getTotalUSD() {
    const subtotal = getSubtotalUSD();
    return subtotal - (subtotal * discountPercent) / 100;
}

function renderCart() {
    cart = cart.filter((item) => products.some((product) => product.id === item.id));

    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    }

    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartItemsContainer.innerHTML =
                '<p class="empty-msg">Корзина пока пуста</p>';
        }

        cart.forEach((item) => {
            const product = products.find((productItem) => productItem.id === item.id);
            if (!product) return;

            const row = document.createElement("div");
            row.className = "cart-item";

            const image = document.createElement("img");
            image.src = product.img;
            image.alt = product.title;

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const title = document.createElement("h4");
            title.className = "cart-item-title";
            title.textContent = product.title;

            const price = document.createElement("span");
            price.className = "cart-item-price";
            price.textContent = formatPrice(product.priceUSD * item.qty);

            const controls = document.createElement("div");
            controls.className = "qty-controls";

            const minusButton = document.createElement("button");
            minusButton.className = "qty-btn";
            minusButton.textContent = "−";
            minusButton.addEventListener("click", () => changeQty(product.id, -1));

            const quantity = document.createElement("span");
            quantity.textContent = item.qty;

            const plusButton = document.createElement("button");
            plusButton.className = "qty-btn";
            plusButton.textContent = "+";
            plusButton.addEventListener("click", () => changeQty(product.id, 1));

            const removeButton = document.createElement("button");
            removeButton.className = "qty-btn";
            removeButton.title = "Удалить";
            removeButton.textContent = "🗑";
            removeButton.addEventListener("click", () => removeFromCart(product.id));

            controls.append(minusButton, quantity, plusButton, removeButton);
            info.append(title, price, controls);
            row.append(image, info);
            cartItemsContainer.appendChild(row);
        });
    }

    const subtotal = getSubtotalUSD();
    const discountUSD = (subtotal * discountPercent) / 100;

    if (discountRow) {
        discountRow.style.display = discountPercent > 0 ? "flex" : "none";
    }

    if (discountAmount) {
        discountAmount.textContent = `-${formatPrice(discountUSD)}`;
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(subtotal - discountUSD);
    }
}

function openCart() {
    if (cartOverlay) cartOverlay.classList.add("open");
}

function closeCart() {
    if (cartOverlay) cartOverlay.classList.remove("open");
}

if (openCartBtn) openCartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);

if (cartOverlay) {
    cartOverlay.addEventListener("click", (event) => {
        if (event.target === cartOverlay) closeCart();
    });
}

/* Промокод */

function setPromoMessage(text, isSuccess) {
    if (!promoMessage) return;

    promoMessage.textContent = text;
    promoMessage.style.color = isSuccess ? "#2ecc71" : "#e74c3c";
}

if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener("click", () => {
        const code = promoInput.value.trim().toUpperCase();

        if (!code) {
            setPromoMessage("Введите промокод", false);
            return;
        }

        if (promoCodes[code]) {
            discountPercent = promoCodes[code];
            setPromoMessage(`Промокод применён: скидка ${discountPercent}%`, true);
        } else {
            discountPercent = 0;
            setPromoMessage("Неверный промокод", false);
        }

        renderCart();
    });
}

/* Оформление заказа */

function updateCheckoutTotal() {
    if (checkoutFinalTotal) {
        checkoutFinalTotal.textContent = formatPrice(getTotalUSD());
    }
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Корзина пуста");
        return;
    }

    closeCart();
    updateCheckoutTotal();

    if (checkoutModal) checkoutModal.classList.add("open");
}

function closeCheckout() {
    if (checkoutModal) checkoutModal.classList.remove("open");
}

if (openCheckoutBtn) openCheckoutBtn.addEventListener("click", openCheckout);
if (closeCheckoutBtn) closeCheckoutBtn.addEventListener("click", closeCheckout);

if (checkoutModal) {
    checkoutModal.addEventListener("click", (event) => {
        if (event.target === checkoutModal) closeCheckout();
    });
}

if (checkoutForm) {
    checkoutForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Спасибо за заказ! Мы скоро свяжемся с вами.");

        cart = [];
        discountPercent = 0;
        saveCart();

        if (promoInput) promoInput.value = "";
        if (promoMessage) promoMessage.textContent = "";

        checkoutForm.reset();
        closeCheckout();
        renderCart();
    });
}

/* Закрытие окон клавишей Escape */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
        closeCart();
        closeCheckout();
    }
});

/* Запуск */

updateFavCount();
renderProducts();
renderCart();
