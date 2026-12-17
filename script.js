const products = [
    {
        id: 1,
        title: "CyberMouse Pro X Superlight",
        category: "tech",
        categoryName: "Электроника",
        priceUSD: 89,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIF.gZJyfcpZsJZ7vFb2HxPb3A%3Fr%3D0%26pid%3DApi&sp=1797528144T0728ccd8396ad7b3b7e6463001f074fe4e412e380cb801f1bd2f06305b69a640",
        desc: "Ультралегкая игровая мышь весом 58 г, сенсор 26000 DPI и гибкий кабель без задержек."
    },
    {
        id: 2,
        title: "Keychron Low-Profile K3",
        category: "tech",
        categoryName: "Электроника",
        priceUSD: 115,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Fae01.alicdn.com%2Fkf%2FHb42ddb57fb424c08ae05369396891e487.png&sp=1797528180T5eadd53679b029fa816fa4c5f002945556078955cc60a549d69cfa7d987ad152",
        desc: "Низкопрофильная механическая клавиатура для быстрой печати и игр. Алюминиевый корпус."
    },
    {
        id: 3,
        title: "Худи Oversize Street Black",
        category: "clothes",
        categoryName: "Одежда",
        priceUSD: 45,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.ObIbhohrmdpipYTsaY2InwHaJ4%3Fr%3D0%26pid%3DApi&sp=1797528216T31a40bb3fd230d88fb88b94170cd927a17fffd5d6c6a39f79052044ca33b137f",
        desc: "Плотный хлопок 420 г/м², свободный крой, не скатывается после стирки."
    },
    {
        id: 4,
        title: "Куртка Windbreaker Tech",
        category: "clothes",
        categoryName: "Одежда",
        priceUSD: 78,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.S00ZdWOnEkI3kA5gnIUXcAHaHa%3Fr%3D0%26pid%3DApi&sp=1797528246T9e888f91f8222a21f6580ca4920d5b733a0526801da9b47fdf3bfb1500eb78f6",
        desc: "Ветро- и влагозащитная куртка для города и путешествий с дышащей мембраной."
    },
    {
        id: 5,
        title: "Кроссовки Air Runner Max",
        category: "sneakers",
        categoryName: "Кроссовки",
        priceUSD: 120,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.dTtmsVgvzEFi-RWEwYjJRwHaHa%3Fr%3D0%26pid%3DApi&sp=1797528283Td8cfc1c5a58af7e39dce4fa615dfe3a74f8f99cdb66ab573b1ca17ef6c7925db",
        desc: "Легкие беговые и повседневные кроссовки с амортизирующей подошвой."
    },
    {
        id: 6,
        title: "Кроссовки Urban Court White",
        category: "sneakers",
        categoryName: "Кроссовки",
        priceUSD: 95,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.kFJ0v2T05Zv14zge979dAQHaFL%3Fr%3D0%26pid%3DApi&sp=1797528317T7ce1a056be1889cebdd4044d92298a617282bb1a682f8d4ce870e04d2261122e",
        desc: "Классические кожаные кеды на каждый день. Износостойкая резина."
    },
    {
        id: 7,
        title: "Видеорегистратор 4K DashCam",
        category: "auto",
        categoryName: "Автотовары",
        priceUSD: 85,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.81PxXh4wPgsXnFzc1cKsMQHaHa%3Fr%3D0%26pid%3DApi&sp=1797528348Td5dcea71fe794ce2b53a84cd1e125e2460eb355eab9a504afab50b8a55d8be97",
        desc: "Съемка в 4K, ночное видение, датчик удара и управление через Wi-Fi со смартфона."
    },
    {
        id: 8,
        title: "Автокомпрессор Turbo Air",
        category: "auto",
        categoryName: "Автотовары",
        priceUSD: 40,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.9oKsmBHuuf5efIA7fgx_2gAAAA%3Fr%3D0%26pid%3DApi&sp=1797528389T38113fd675b7ab1bc68b439d18cd44dad355843000b96010f5329cf5c09e5c6e",
        desc: "Цифровой манометр, автостоп при достижении нужного давления, встроенный фонарик."
    },
    {
        id: 9,
        title: "Комбо Бургер + Картофель Фри",
        category: "food",
        categoryName: "Еда",
        priceUSD: 12,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.hAO-26H4VhajLfdWxmF9UwHaE7%3Fr%3D0%26pid%3DApi&sp=1797528419T75bbb0f29d437a23c013b8c7543870da27fd4b236b4cc534e8832f30a72fa679",
        desc: "Сочная котлета из мраморной говядины, сыр чеддер, фирменный соус и хрустящий картофель."
    },
    {
        id: 10,
        title: "Пицца Пепперони 35 см",
        category: "food",
        categoryName: "Еда",
        priceUSD: 15,
        img: "https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.S7Et9WWsfsZcDB5-1xyD2QHaHa%3Fr%3D0%26pid%3DApi&sp=1797528453Tcf9cefb45545dbc6a98380b2502a1061fc19266ee2e84660770800e7ecc218ab",
        desc: "Тонкое хрустящее тесто, моцарелла, пикантная пепперони и томатный соус."
    }
];

const currencyRates = {
    USD: { rate: 1, symbol: "$" },
    UZS: { rate: 12800, symbol: "сум" },
    RUB: { rate: 92, symbol: "₽" }
};

let currentCurrency = localStorage.getItem('megaCurrency') || 'USD';
let cart = JSON.parse(localStorage.getItem('megaCart')) || [];
let favorites = JSON.parse(localStorage.getItem('megaFavs')) || [];
let currentCategory = 'all';
let searchQuery = '';
let sortType = 'default';
let discountPercent = 0;

const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const currencySelect = document.getElementById('currencySelect');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const categoryButtons = document.querySelectorAll('.cat-btn');
const favFilterBtn = document.getElementById('favFilterBtn');
const favCount = document.getElementById('favCount');

const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

const promoInput = document.getElementById('promoInput');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoMessage = document.getElementById('promoMessage');
const discountRow = document.getElementById('discountRow');
const discountAmount = document.getElementById('discountAmount');

const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBody = document.getElementById('modalBody');

const checkoutModal = document.getElementById('checkoutModal');
const openCheckoutBtn = document.getElementById('openCheckoutBtn');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutFinalTotal = document.getElementById('checkoutFinalTotal');

function formatPrice(usdAmount) {
    const { rate, symbol } = currencyRates[currentCurrency];
    const converted = Math.round(usdAmount * rate);
    return `${converted.toLocaleString('ru-RU')} ${symbol}`;
}

if (localStorage.getItem('megaTheme') === 'light') {
    document.body.classList.add('light-theme');
    themeToggleBtn.textContent = '🌙';
}

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    themeToggleBtn.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('megaTheme', isLight ? 'light' : 'dark');
});

currencySelect.value = currentCurrency;
currencySelect.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    localStorage.setItem('megaCurrency', currentCurrency);
    renderProducts();
    renderCart();
});

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('megaFavs', JSON.stringify(favorites));
    updateFavCount();
    renderProducts();
}

function updateFavCount() {
    favCount.textContent = favorites.length;
}

function renderProducts() {
    let filtered = products.filter(item => {
        const matchesCat = currentCategory === 'all' || 
                           (currentCategory === 'favorites' ? favorites.includes(item.id) : item.category === currentCategory);
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    if (sortType === 'price-asc') {
        filtered.sort((a, b) => a.priceUSD - b.priceUSD);
    } else if (sortType === 'price-desc') {
        filtered.sort((a, b) => b.priceUSD - a.priceUSD);
    }

    productsGrid.innerHTML = '';

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="color:var(--text-muted); grid-column: 1/-1; text-align:center; padding: 40px 0;">Товары не найдены</p>';
        return;
    }

    filtered.forEach(product => {
        const isFav = favorites.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <button class="fav-card-btn" onclick="toggleFavorite(${product.id})" title="В избранное">
                ${isFav ? '❤️' : '🤍'}
            </button>
            <img src="${product.img}" alt="${product.title}" class="product-img" onclick="openModal(${product.id})">
            <div class="product-info">
                <span class="product-cat">${product.categoryName}</span>
                <h3 class="product-title" onclick="openModal(${product.id})">${product.title}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.priceUSD)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function addToCart(id) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }
    saveAndUpdateCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveAndUpdateCart();
}

function saveAndUpdateCart() {
    localStorage.setItem('megaCart', JSON.stringify(cart));
    renderCart();
}

function getCartTotals() {
    const rawTotalUSD = cart.reduce((sum, item) => sum + item.priceUSD * item.qty, 0);
    const discountUSD = (rawTotalUSD * discountPercent) / 100;
    const finalTotalUSD = rawTotalUSD - discountUSD;
    return { rawTotalUSD, discountUSD, finalTotalUSD };
}

function renderCart() {
    alert(`Спасибо, ${name}!\nВаш заказ на сумму ${formatPrice(finalTotalUSD)} принят.\nДоставка по адресу: ${address}`);

    cart = [];
    discountPercent = 0;
    promoInput.value = '';
    promoMessage.textContent = '';
    checkoutForm.reset();
    saveAndUpdateCart();
    checkoutModal.classList.remove('open');
};

updateFavCount();
renderProducts();
renderCart();
