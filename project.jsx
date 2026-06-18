const restaurants = [
  {
    id: 1,
    name: "Yomato Foods",
    tags: "Burger, Pizza, Fries",
    rating: 4.2,
    time: "30-40 min",
    price: "₹150 for two",
    category: ["burger", "pizza"],
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
  },
  {
    id: 2,
    name: "Delhi Spice Hub",
    tags: "Biryani, Kebab, Curry",
    rating: 4.5,
    time: "40-50 min",
    price: "₹200 for two",
    category: ["biryani"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"
  },
  {
    id: 3,
    name: "Street Food Junction",
    tags: "Pizza, Momos, Chaat",
    rating: 4.0,
    time: "25-35 min",
    price: "₹120 for two",
    category: ["pizza", "momos"],
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
  }
];

const categories = [
  { label: "Burger", icon: "🍔", key: "burger" },
  { label: "Pizza", icon: "🍕", key: "pizza" },
  { label: "Biryani", icon: "🍛", key: "biryani" },
  { label: "Momos", icon: "🥟", key: "momos" }
];

let activeCategory = null;

/* Render Categories */
function renderCategories() {
  const container = document.getElementById("categoryContainer");

  container.innerHTML = categories.map(cat => `
    <div class="category ${activeCategory === cat.key ? "active" : ""}"
      onclick="toggleCategory('${cat.key}')">
      <div>${cat.icon}</div>
      <div>${cat.label}</div>
    </div>
  `).join("");
}

/* Render Restaurants */
function renderRestaurants() {
  const container = document.getElementById("restaurantContainer");
  const search = document.getElementById("searchInput").value.toLowerCase();

  const filtered = restaurants.filter(r => {
    const matchSearch =
      r.name.toLowerCase().includes(search) ||
      r.tags.toLowerCase().includes(search);

    const matchCategory =
      !activeCategory || r.category.includes(activeCategory);

    return matchSearch && matchCategory;
  });

  container.innerHTML = filtered.map(r => `
    <div class="card">
      <img src="${r.img}" />
      <div class="card-content">
        <h3>${r.name}</h3>
        <p>${r.tags}</p>
        <p>⭐ ${r.rating} | 🕐 ${r.time} | 💰 ${r.price}</p>
        <button onclick="order('${r.name}')">Order Now</button>
      </div>
    </div>
  `).join("");
}

/* Events */
function toggleCategory(key) {
  activeCategory = activeCategory === key ? null : key;
  renderCategories();
  renderRestaurants();
}

function handleSearch() {
  const value = document.getElementById("searchInput").value;
  if (!value.trim()) {
    alert("Please enter something to search!");
  }
  renderRestaurants();
}

function order(name) {
  alert(`🎉 Order placed at ${name}!`);
}

/* Initial render */
renderCategories();
renderRestaurants();