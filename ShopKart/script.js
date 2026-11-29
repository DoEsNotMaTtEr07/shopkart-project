const products = [
    {
        id: 1,
        name: "Sony WH-1000XM4 Wireless Headphones",
        price: 4999,
        category: "electronics",
        categoryLabel: "Electronics",
        rating: "★★★★★ (1,420)",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        description: "Industry-leading noise cancellation over-ear Bluetooth headphones with 30-hour battery life, touch controls, and deep bass."
    },
    {
        id: 2,
        name: "Boat Rockerz 450 On-Ear Headphones",
        price: 1499,
        category: "electronics",
        categoryLabel: "Electronics",
        rating: "★★★★☆ (2,890)",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&q=80",
        description: "Lightweight wireless on-ear headphones with 40mm dynamic drivers, plush ear cushions, and 15 hours of non-stop playback."
    },
    {
        id: 3,
        name: "AirPods Pro Wireless Earbuds",
        price: 3499,
        category: "electronics",
        categoryLabel: "Electronics",
        rating: "★★★★★ (1,110)",
        image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=500&q=80",
        description: "Sweat-resistant true wireless earbuds with active noise cancellation, transparency mode, and MagSafe wireless charging case."
    },
    {
        id: 4,
        name: "Smart Fitness Watch Series 7",
        price: 2799,
        category: "electronics",
        categoryLabel: "Electronics",
        rating: "★★★★☆ (850)",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        description: "Water-resistant smartwatch featuring 24/7 heart rate monitoring, SpO2 tracking, 100+ sports modes, and an AMOLED display."
    },
    {
        id: 5,
        name: "Men's Classic Cotton Casual Shirt",
        price: 1199,
        category: "mens",
        categoryLabel: "Men's Fashion",
        rating: "★★★★☆ (430)",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80",
        description: "100% breathable pure cotton shirt tailored for a regular comfortable fit. Ideal for office wear and weekend outings."
    },
    {
        id: 6,
        name: "Men's Slim Fit Denim Jacket",
        price: 2299,
        category: "mens",
        categoryLabel: "Men's Fashion",
        rating: "★★★★★ (610)",
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&q=80",
        description: "Rugged washed blue denim jacket with button closure, chest flap pockets, and soft inner lining for all-season layering."
    },
    {
        id: 7,
        name: "Men's Lightweight Running Shoes",
        price: 2499,
        category: "mens",
        categoryLabel: "Men's Fashion",
        rating: "★★★★☆ (910)",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        description: "Breathable mesh running shoes with cushioned EVA sole for shock absorption and strong grip during daily workouts."
    },
    {
        id: 8,
        name: "Men's Polarized Aviator Sunglasses",
        price: 899,
        category: "mens",
        categoryLabel: "Men's Fashion",
        rating: "★★★★☆ (640)",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
        description: "Classic metal frame sunglasses with UV400 polarized lenses that cut road glare and protect eyes during bright sunny days."
    },
    {
        id: 9,
        name: "Women's Floral Summer Midi Dress",
        price: 1599,
        category: "womens",
        categoryLabel: "Women's Fashion",
        rating: "★★★★★ (780)",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80",
        description: "Soft flowy rayon floral print midi dress with adjustable waist tie and flared hem. Comfortable for brunches and vacations."
    },
    {
        id: 10,
        name: "Women's Embroidered Cotton Kurti",
        price: 949,
        category: "womens",
        categoryLabel: "Women's Fashion",
        rating: "★★★★☆ (1,050)",
        image: "https://images.unsplash.com/photo-1742742459138-253e807f2ed2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        description: "Straight-cut pure cotton kurti with delicate neckline embroidery and three-quarter sleeves for effortless daily ethnic wear."
    },
    {
        id: 11,
        name: "Women's Structured Tote Handbag",
        price: 1899,
        category: "womens",
        categoryLabel: "Women's Fashion",
        rating: "★★★★★ (540)",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80",
        description: "Spacious faux-leather shoulder tote bag with zippered compartments, sturdy top handles, and detachable crossbody strap."
    },
    {
        id: 12,
        name: "Women's Casual White Sneakers",
        price: 1799,
        category: "womens",
        categoryLabel: "Women's Fashion",
        rating: "★★★★☆ (690)",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80",
        description: "Minimalist cushioned low-top sneakers with memory foam insole that pairs effortlessly with jeans, dresses, or trousers."
    },
    {
        id: 13,
        name: "Ceramic Coffee Mug Set (2 Pcs)",
        price: 699,
        category: "home",
        categoryLabel: "Home & Kitchen",
        rating: "★★★★★ (320)",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80",
        description: "Set of 2 handcrafted matte-finish ceramic mugs (350ml each). Microwave and dishwasher safe for everyday tea or coffee."
    },
    {
        id: 14,
        name: "Modern Wooden Bedside Table Lamp",
        price: 1499,
        category: "home",
        categoryLabel: "Home & Kitchen",
        rating: "★★★★☆ (215)",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
        description: "Warm ambient desk lamp crafted with a natural wood base and linen fabric shade. Includes an energy-saving warm LED bulb."
    },
    {
        id: 15,
        name: "Non-Stick Granite Cookware Fry Pan",
        price: 1299,
        category: "home",
        categoryLabel: "Home & Kitchen",
        rating: "★★★★☆ (480)",
        image: "https://images.unsplash.com/photo-1789870905176-7591b750a055?q=80&w=834&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        description: "PFOA-free 24cm granite-coated frying pan compatible with both gas stoves and induction cooktops, with cool-touch handle."
    },
    {
        id: 16,
        name: "Aromatic Scented Soy Candle Jar",
        price: 549,
        category: "home",
        categoryLabel: "Home & Kitchen",
        rating: "★★★★★ (390)",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&q=80",
        description: "Hand-poured vanilla and sandalwood soy wax candle in a reusable frosted glass jar with up to 35 hours of burn time."
    }
];

let cart = [];
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function changeSlide(step) {
    showSlide(currentSlide + step);
}

function goToSlide(index) {
    showSlide(index);
}

setInterval(() => {
    changeSlide(1);
}, 4500);

function displayProducts(items) {
    const productList = document.getElementById("product-list");
    const productCount = document.getElementById("product-count");
    productList.innerHTML = "";
    productCount.innerText = items.length;

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found matching your filters. Try clearing filters.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <img src="${product.image}" alt="${product.name}" onclick="openProductDetails(${product.id})">
                <span class="category-tag">${product.categoryLabel}</span>
                <div class="product-title" onclick="openProductDetails(${product.id})">${product.name}</div>
                <div class="product-rating">${product.rating}</div>
            </div>
            <div>
                <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productList.appendChild(card);
    });
}

function filterProducts() {
    const searchText = document.getElementById("search-input").value.toLowerCase();
    const selectedCategory = document.getElementById("category-select").value;
    const selectedPrice = document.getElementById("price-filter").value;
    const sortBy = document.getElementById("sort-filter").value;

    let filtered = products.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchText) || 
                              item.description.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
        
        let matchesPrice = true;
        if (selectedPrice === "under1000") {
            matchesPrice = item.price < 1000;
        } else if (selectedPrice === "1000to3000") {
            matchesPrice = item.price >= 1000 && item.price <= 3000;
        } else if (selectedPrice === "above3000") {
            matchesPrice = item.price > 3000;
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortBy === "lowToHigh") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "highToLow") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

function setCategory(category) {
    document.getElementById("category-select").value = category;
    filterProducts();
    document.querySelector(".container").scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
    document.getElementById("search-input").value = "";
    document.getElementById("category-select").value = "all";
    document.getElementById("price-filter").value = "all";
    document.getElementById("sort-filter").value = "default";
    displayProducts(products);
}

function openProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById("modal-img").src = product.image;
    document.getElementById("modal-category").innerText = product.categoryLabel;
    document.getElementById("modal-title").innerText = product.name;
    document.getElementById("modal-rating").innerText = product.rating;
    document.getElementById("modal-price").innerText = "₹" + product.price.toLocaleString('en-IN');
    document.getElementById("modal-desc").innerText = product.description;
    
    const addBtn = document.getElementById("modal-add-btn");
    addBtn.onclick = function() {
        addToCart(product.id);
        closeModal();
    };

    document.getElementById("product-modal").classList.add("open");
    document.getElementById("overlay").classList.add("active");
}

function closeModal() {
    document.getElementById("product-modal").classList.remove("open");
    document.getElementById("overlay").classList.remove("active");
}

function closeAllPopups() {
    document.getElementById("product-modal").classList.remove("open");
    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("overlay").classList.remove("active");
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is currently empty.</p>';
        cartTotal.innerText = "0";
        return;
    }

    cartItemsContainer.innerHTML = "";
    let totalAmount = 0;

    cart.forEach(item => {
        totalAmount += item.price * item.quantity;
        
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</p>
            </div>
            <div class="qty-controls">
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotal.innerText = totalAmount.toLocaleString('en-IN');
}

function toggleCart() {
    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar.classList.contains("open")) {
        sidebar.classList.remove("open");
        overlay.classList.remove("active");
    } else {
        closeAllPopups();
        sidebar.classList.add("open");
        overlay.classList.add("active");
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some items first.");
        return;
    }
    alert("Order placed successfully! Thank you for shopping with ShopKart.");
    cart = [];
    updateCartUI();
    closeAllPopups();
}

displayProducts(products);