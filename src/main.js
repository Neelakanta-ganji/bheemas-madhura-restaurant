

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Menu Data based on the provided image
const menuData = [
  // Biryani
  { id: 1, name: "Mutton Biryani", category: "Biryani", price: "₹330", desc: "Single: ₹180 | Family: ₹750" },
  { id: 2, name: "Chicken Biryani", category: "Biryani", price: "₹260", desc: "Single: ₹140 | Family: ₹600" },
  { id: 3, name: "Chicken 65 Biryani", category: "Biryani", price: "₹350", desc: "Single: ₹180 | Family: ₹750" },
  { id: 4, name: "Egg Biryani", category: "Biryani", price: "₹180", desc: "Family: ₹400" },
  { id: 5, name: "Veg Biryani", category: "Biryani", price: "₹160", desc: "Family: ₹350" },
  { id: 6, name: "Paneer Biryani", category: "Biryani", price: "₹240", desc: "Family: ₹500" },
  { id: 7, name: "Mushroom Biryani", category: "Biryani", price: "₹240", desc: "Family: ₹500" },
  
  // Mandi
  { id: 8, name: "Chicken Mandi 2 Piece", category: "Mandi", price: "₹450", desc: "4 Piece: ₹850 | Juicy 2 Piece: ₹500" },
  { id: 9, name: "Mutton Mandi 2 Piece", category: "Mandi", price: "₹650", desc: "4 Piece: ₹1200 | Juicy 2 Piece: ₹700" },
  { id: 10, name: "Fish Mandi 2 Piece", category: "Mandi", price: "₹600", desc: "Deliciously spiced fish mandi" },
  
  // Fried Rice
  { id: 11, name: "Chicken Fried Rice", category: "Fried Rice", price: "₹150", desc: "Full: ₹200" },
  { id: 12, name: "Egg Fried Rice", category: "Fried Rice", price: "₹130", desc: "Full: ₹150" },
  { id: 13, name: "Veg Fried Rice", category: "Fried Rice", price: "₹120", desc: "Full: ₹140" },
  { id: 14, name: "Paneer Fried Rice", category: "Fried Rice", price: "₹150", desc: "Full: ₹200" }
];

const categories = ["All", "Biryani", "Mandi", "Fried Rice"];
const menuGrid = document.getElementById('menu-grid');
const categoriesContainer = document.querySelector('.menu-categories');

function renderMenu(category = "All") {
  menuGrid.innerHTML = '';
  
  const filtered = category === "All" 
    ? menuData 
    : menuData.filter(item => item.category === category);
    
  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-item';
    card.innerHTML = `
      <div class="menu-item-info">
        <div class="menu-item-header">
          <h3 class="menu-item-title">${item.name}</h3>
          <span class="menu-item-price">${item.price}</span>
        </div>
        <p class="menu-item-desc">${item.desc}</p>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

function renderCategories() {
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `category-btn ${cat === 'All' ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderMenu(cat);
    });
    categoriesContainer.appendChild(btn);
  });
}

// Init Function
function init() {
  renderCategories();
  renderMenu();
}

init();
