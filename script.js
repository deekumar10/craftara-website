const instagram = "https://www.instagram.com/the.craftara/";

const products = [
    {
        id: 1,
        name: "Personalised Floral Resin Photo Frame",
        category: "frames",
        label: "Photo Frames",
        price: 649,
        description: "Preserve your favourite memories in a beautiful resin frame decorated with real dried flowers 🌸 and delicate golden flakes ✨. A meaningful keepsake for someone special.",
        highlights: [
            "🌸 Real dried flowers",
            "✨ Decorative gold flakes",
            "📸 Personalised photograph and name",
            "📏 4-inch resin frame",
            "🎁 Perfect for meaningful gifts"
        ],
        images: [
            "photoframe-1.jpg",
            "photoframe-2.jpg",
            "photoframe-3.jpg"
        ]
    },
    {
        id: 2,
        name: "Minecraft-Inspired Name Keychain",
        category: "keychains",
        label: "Keychains",
        price: 229,
        description: "Bring your favourite pixelated world to life! 🎮 Featuring a Minecraft-inspired sword and personalised pixel-style name, this keychain is a fun accessory for gaming enthusiasts.",
        highlights: [
            "🎮 Minecraft-inspired design",
            "⚔️ Pixel-style sword",
            "🔑 Personalised name",
            "🎁 A fun gift for gamers"
        ],
        images: [
            "minecraft-2.jpg",
            "minecraft-1.jpg",
            "minecraft-3.jpg"
        ]
    },
    {
        id: 3,
        name: "Personalised Floral Resin Gift Combo",
        category: "combos",
        label: "Gift Combos",
        price: 649,
        description: "Double the charm with a beautiful floral nameplate and matching keychain 🌷. Delicate flowers and golden accents make this personalised duo a thoughtful gift.",
        highlights: [
            "🌷 Floral resin nameplate",
            "🔑 Matching personalised keychain",
            "✨ Real flowers and gold flakes",
            "🎁 Beautiful coordinated gift set",
            "Individual items also available on enquiry"
        ],
        images: [
            "combo-2.jpg",
            "combo-1.jpg",
            "combo-3.jpg"
        ]
    },
    {
        id: 4,
        name: "Basketball-Themed Resin Keychain",
        category: "keychains",
        label: "Keychains",
        price: 179,
        description: "Carry your love for basketball wherever you go! 🏀 A sporty personalised keychain featuring a bold basketball-inspired design and your chosen name.",
        highlights: [
            "🏀 Basketball-inspired design",
            "🧡 Bold orange and black detailing",
            "🔑 Personalised name",
            "🎁 Perfect for basketball enthusiasts"
        ],
        images: [
            "basketball-1.jpg",
            "basketball-2.jpg"
        ]
    },
    {
        id: 5,
        name: "Multicolour Floral Resin Name Plaque",
        category: "plaques",
        label: "Name Plaques",
        price: 1199,
        description: "A little garden captured in resin 🌺. Beautiful multicoloured flowers surround your personalised name, creating an elegant decorative piece full of character.",
        highlights: [
            "🌺 Real multicoloured flowers",
            "✨ Decorative resin finish",
            "🎨 Personalised name",
            "🏡 Ideal for desks and home decor",
            "🎁 Thoughtful personalised gift"
        ],
        images: [
            "floral-1.jpg",
            "floral-2.jpg",
            "floral-3.jpg"
        ]
    },
    {
        id: 6,
        name: "Personalised Acrylic Initial Keychain",
        category: "keychains",
        label: "Keychains",
        price: 179,
        description: "Simple, stylish and uniquely yours 🤍. This lightweight acrylic keychain combines your chosen initial and name to create an everyday accessory with a personal touch.",
        highlights: [
            "🤍 Clear acrylic design",
            "🔤 Personalised initial and name",
            "🔑 Lightweight everyday accessory",
            "🎁 Simple and thoughtful gift"
        ],
        images: [
            "acrylic-1.jpg"
        ]
    },
    {
        id: 7,
        name: "Football-Themed Resin Keychain",
        category: "keychains",
        label: "Keychains",
        price: 179,
        description: "Celebrate your passion for the beautiful game ⚽. This personalised football-themed resin keychain is a stylish way to carry your love for the sport.",
        highlights: [
            "⚽ Football-inspired design",
            "🔑 Personalised keychain",
            "🎨 Customisation available",
            "🎁 Ideal for football fans"
        ],
        images: [
            "football-1.jpg",
            "football-2.jpg",
            "football-3.jpg",
            "football-4.jpg"
        ]
    },
    {
        id: 8,
        name: "Green Floral Resin Name Plaque",
        category: "plaques",
        label: "Name Plaques",
        price: 1199,
        description: "Inspired by the calming beauty of nature 🌿. Elegant green floral detailing and a personalised name come together in this beautiful resin keepsake.",
        highlights: [
            "🌿 Nature-inspired green design",
            "🌸 Beautiful floral detailing",
            "🎨 Personalised name",
            "🏡 Elegant decorative piece"
        ],
        images: [
            "greenfloral-1.jpg"
        ]
    },
    {
        id: 9,
        name: "Zebra-Print Personalised Keychain",
        category: "keychains",
        label: "Keychains",
        price: 179,
        description: "Make a statement with a bold zebra-print accessory 🦓. Personalised with your chosen name, this stylish keychain adds a playful touch to your everyday essentials.",
        highlights: [
            "🦓 Stylish zebra-print pattern",
            "🖤 Classic black and white design",
            "🔑 Personalised name",
            "🎁 Unique everyday accessory"
        ],
        images: [
            "zebra-1.jpg",
            "zebra-2.jpg"
        ]
    },
    {
        id: 10,
        name: "Porsche 911 GT3 Miniature Model",
        category: "collectibles",
        label: "Collectibles",
        price: 1799,
        description: "Bring automotive elegance to your collection 🏎️. This striking black Porsche 911 GT3 miniature features detailed interiors, opening components and illuminated lights.",
        highlights: [
            "🏎️ Porsche 911 GT3 miniature",
            "🖤 Elegant black exterior",
            "🚪 Opening doors and bonnet",
            "✨ Illuminated lights",
            "🎁 Ideal for automobile enthusiasts"
        ],
        images: [
            "porsche-3.jpg",
            "porsche-1.jpg",
            "porsche-2.jpg",
            "porsche-4.jpg",
            "porsche-5.jpg",
            "porsche-6.jpg",
            "porsche-7.jpg"
        ]
    }
];

// Format product prices

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// Display products

const productGrid = document.getElementById("product-grid");

function displayProducts(category = "all") {
    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    productGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <img src="images/${product.images[0]}"
                alt="${product.name}" loading="lazy">

            <div class="product-info">
                <span class="product-category">
                    ${product.label}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="price">
                    ${formatPrice(product.price)}
                </span>

                <p>🎨 Customisation available</p>

                <button class="btn"
                    onclick="openProduct(${product.id})">
                    View Product
                </button>
            </div>
        </article>
    `).join("");
}

// Category filters

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        displayProducts(button.dataset.category);
    });
});

filterButtons.forEach(button => {
    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );
});

// Product detail window

const modal = document.getElementById("product-modal");
const modalContent = document.getElementById("modal-content");

function openProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    modalContent.innerHTML = `
        <div class="modal-layout">

            <div class="product-gallery">
                <img class="main-product-image"
                    id="main-product-image"
                    src="images/${product.images[0]}"
                    alt="${product.name}">

                <div class="thumbnail-gallery">
                    ${product.images.map((image, index) => `
                        <button
                            class="${index === 0 ? "active" : ""}"
                            onclick="changeImage('${image}', this)"
                            aria-label="View product photo ${index + 1}">
                            <img src="images/${image}"
                                alt="Product photo ${index + 1}">
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="modal-details">
                <span class="product-category">
                    ${product.label}
                </span>

                <h2>${product.name}</h2>

                <span class="price">
                    ${formatPrice(product.price)}
                </span>

                <p>${product.description}</p>

                <h3>Product Highlights</h3>

                <ul>
                    ${product.highlights.map(item => `
                        <li>${item}</li>
                    `).join("")}
                </ul>

                <p>
                    <strong>🎨 Customisation:</strong>
                    Available. Contact us to discuss your preferences.
                </p>

                <p>
                    <strong>📦 Shipping:</strong>
                    Additional shipping charges apply depending
                    on the delivery location.
                </p>

                <a href="${instagram}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn">
                    Order via Instagram
                </a>

                <button class="btn btn-outline"
                    onclick="copyOrder(${product.id}, this)">
                    Copy Order Message
                </button>
            </div>
        </div>
    `;

    modal.showModal();
    modal.scrollTop = 0;
    document.body.style.overflow = "hidden";
}

// Switch product photographs

function changeImage(image, button) {
    document.getElementById("main-product-image").src =
        "images/" + image;

    document.querySelectorAll(".thumbnail-gallery button")
        .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
}

// Close product window

document.getElementById("close-modal")
    .addEventListener("click", () => {
        modal.close();
    });

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.close();
    }
});

modal.addEventListener("close", () => {
    document.body.style.overflow = "";
});

// Copy personalised order enquiry

async function copyOrder(id, button) {
    const product = products.find(item => item.id === id);

    const message =
        `Hi Craftara! I am interested in the ${product.name} ` +
        `(${formatPrice(product.price)}). ` +
        `Could you please share the customisation options ` +
        `and shipping details? Thank you!`;

    try {
        await navigator.clipboard.writeText(message);

        button.textContent = "Message Copied!";

        setTimeout(() => {
            button.textContent = "Copy Order Message";
        }, 2500);
    } catch (error) {
        window.prompt("Copy your order message:", message);
    }
}

// Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Load the complete product catalogue

displayProducts();
const correctedImages = {
    1: ["photfr1.jpeg", "photofr2.jpeg", "photofr3.jpeg"],
    2: ["mine1.jpeg", "mine2.jpeg", "mine3.jpeg"],
    3: ["combo1.jpeg", "combo2.jpeg", "combo3.jpeg"],
    4: ["basket1.jpeg", "basket2.jpeg"],
    5: ["floral1.jpeg", "floral2.jpeg", "floral3.jpeg"],
    6: ["acrylic.jpeg"],
    7: ["football1.jpeg", "football2.jpeg", "football3.jpeg"],
    8: ["gfloral.jpeg"],
    9: ["zebra1.jpeg", "zebra2.jpeg"],
    10: ["porsche.jpeg", "porsche2.jpeg", "posche3.jpeg", "porsche4.jpeg", "porsche5.jpeg", "posche6.jpeg"]
};

products.forEach(product => {
    if (correctedImages[product.id]) {
        product.images = correctedImages[product.id];
    }
});

displayProducts();