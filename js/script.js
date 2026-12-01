const products = [
    {
        id: 1,
        name: "GTA VI Collector's Box Set",
        price: 399.99,
        category: "boxset",
        tag: "LIMITED EDITION",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80",
        desc: "Steelbook disc, Vice City neon artbook, Leonida map, metal keychain & collector's lockbox."
    },
    {
        id: 2,
        name: "GTA V Premium Edition (PS5 Disc)",
        price: 39.99,
        category: "disc",
        tag: "PHYSICAL DISC",
        image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=800&q=80",
        desc: "Blu-ray physical disc, Los Santos paper map & Criminal Enterprise Starter Pack."
    },
    {
        id: 3,
        name: "GTA Online Megalodon Shark Box",
        price: 89.99,
        category: "disc",
        tag: "DIGITAL + BOX",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
        desc: "$10,000,000 GTA Online cash code inside a collectible metal Rockstar tin."
    },
    {
        id: 4,
        name: "Red Dead Redemption II Ultimate Disc",
        price: 59.99,
        category: "disc",
        tag: "2-DISC SET",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        desc: "Exclusive Steelbook case, 2 discs, printed world map & Outlaw Survival Kit."
    },
    {
        id: 5,
        name: "PS5 DualSense GTA VI Vice Edition",
        price: 119.99,
        category: "gear",
        tag: "CUSTOM GEAR",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80",
        desc: "Custom neon sunset DualSense wireless controller with embossed VI logo."
    },
    {
        id: 6,
        name: "GTA Trilogy: Definitive Box Set",
        price: 69.99,
        category: "boxset",
        tag: "3 GAMES DISC",
        image: "https://images.unsplash.com/photo-1592155931584-901ac15763e3?auto=format&fit=crop&w=800&q=80",
        desc: "Includes GTA III, Vice City, and San Andreas physical discs in a collector's slipcase."
    },
    {
        id: 7,
        name: "Vice City Neon Palms Hoodie",
        price: 74.99,
        category: "gear",
        tag: "OFFICIAL MERCH",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
        desc: "Heavyweight black cotton hoodie with embroidered Vice City sunset & Rockstar patch."
    },
    {
        id: 8,
        name: "GTA IV Complete Edition (PC/Console)",
        price: 29.99,
        category: "disc",
        tag: "CLASSIC DISC",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
        desc: "Liberty City full game disc + The Lost and Damned & The Ballad of Gay Tony."
    },
    {
        id: 9,
        name: "Rockstar Brass Zippo Lighter",
        price: 49.99,
        category: "gear",
        tag: "COLLECTIBLE",
        image: "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=800&q=80",
        desc: "Official heavy-duty brushed metal lighter engraved with the Rockstar Games emblem."
    },
    {
        id: 10,
        name: "GTA San Andreas 20th Anniversary Box",
        price: 149.99,
        category: "boxset",
        tag: "RARE BOX SET",
        image: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&w=800&q=80",
        desc: "Grove Street bandana, metal license plate, remastered disc & hardbound photo book."
    }
];

let cart = [];

// Mahsulotlarni rasmlar bilan ekranga chiqarish
function renderProducts(list) {
    const grid = document.getElementById("products-grid");
    grid.innerHTML = list.map(item => `
        <div class="product-card">
            <div>
                <div class="product-img-box">
                    <span class="product-tag ${item.tag.includes('LIMITED') || item.tag.includes('RARE') ? 'limited' : ''}">${item.tag}</span>
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <h3>${item.name}</h3>
                <p class="product-desc">${item.desc}</p>
            </div>
            <div>
                <div class="price-row">
                    <span class="price">$${item.price.toFixed(2)}</span>
                </div>
                <button class="add-cart-btn" onclick="addToCart(${item.id})">+ ADD TO CART</button>
            </div>
        </div>
    `).join("");
}

// Kategoriya bo'yicha filtrlash
function filterCategory(cat, btn) {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    if (cat === "all") {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === cat);
        renderProducts(filtered);
    }
}

// Qidiruv oynasini ochish/yopish
function toggleSearch() {
    const box = document.getElementById("search-box");
    box.classList.toggle("active");
    if (box.classList.contains("active")) {
        document.getElementById("search-input").focus();
    }
}

// Mahsulotlarni qidirish
function searchProducts() {
    const query = document.getElementById("search-input").value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query)
    );
    renderProducts(filtered);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Savatchaga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push(product);
        updateCartUI();
    }
}

// Savatchadan o'chirish
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Savatchani yangilash
function updateCartUI() {
    document.getElementById("cart-count").textContent = cart.length;
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        cartTotal.textContent = "$0.00";
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${item.image}" style="width:45px; height:45px; object-fit:cover; border:1px solid #333;">
                    <div>
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${idx})">✕</button>
            </div>
        `;
    }).join("");

    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Savatcha oynasini ochish/yopish
function toggleCart() {
    document.getElementById("cart-modal").classList.toggle("open");
}

// Buyurtmani tasdiqlash
function checkoutOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you! Your GTA Store order has been placed!");
    cart = [];
    updateCartUI();
    toggleCart();
}

// Sahifa ochilganda barcha mahsulotlarni ko'rsatish
renderProducts(products);