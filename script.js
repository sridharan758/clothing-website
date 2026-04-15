// ── DATA ──────────────────────────────────────────────────────────────
const products = [
  { id:1, name:"Linen Wrap Dress", category:"women", tag:"new", price:3499, colors:["#E8D5C4","#8B5E3C","#2D2D2A"], sizes:["XS","S","M","L","XL"], badge:"New", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80", desc:"A relaxed wrap silhouette in premium European linen. Perfect for warm days and cooler evenings. Adjustable tie closure, side pockets." },
  { id:2, name:"Classic Oxford Shirt", category:"men", tag:"", price:2299, colors:["#FDFCF9","#C5D0E6","#B5C4B1"], sizes:["S","M","L","XL","XXL"], badge:"", img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80", desc:"Timeless Oxford-weave cotton shirt with a slightly relaxed fit. Button-down collar, chest pocket, machine washable." },
  { id:3, name:"High-Waist Linen Trousers", category:"women", tag:"new", price:2799, originalPrice:3499, colors:["#C4B49A","#2D2D2A","#7A8C7B"], sizes:["XS","S","M","L"], badge:"Sale", img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80", desc:"Wide-leg linen trousers with an elasticated waist for all-day comfort. Deep pockets and a fluid drape." },
  { id:4, name:"Merino Crew Knit", category:"men", tag:"", price:4199, colors:["#8B6F5E","#3A4A5C","#4A4A40"], sizes:["S","M","L","XL"], badge:"", img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80", desc:"Superfine merino wool crew neck sweater. Remarkably soft, temperature-regulating, and wrinkle-resistant." },
  { id:5, name:"Printed Silk Blouse", category:"women", tag:"new", price:3999, colors:["#D4B896","#A8C0B0","#C4A0B0"], sizes:["XS","S","M","L","XL"], badge:"New", img:"https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80", desc:"100% silk blouse with a botanical print. V-neck with a subtle ruffle. Hand wash only. The ultimate statement top." },
  { id:6, name:"Structured Canvas Tote", category:"accessories", tag:"", price:1899, colors:["#E8E0D0","#2D2D2A","#C4622D"], sizes:["One Size"], badge:"", img:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80", desc:"Heavy-duty canvas tote with leather handles and a zippered inner pocket. Fits a 15\" laptop. Ethical production." },
  { id:7, name:"Relaxed Linen Shorts", category:"men", tag:"", price:1999, originalPrice:2499, colors:["#C4B49A","#7A8C7B","#2D2D2A"], sizes:["S","M","L","XL","XXL"], badge:"Sale", img:"https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=600&q=80", desc:"Mid-thigh linen shorts with a drawstring waist and side pockets. Breathable and stylish for any warm-weather outing." },
  { id:8, name:"Pleated Midi Skirt", category:"women", tag:"", price:2599, colors:["#D4C4B4","#8B6F5E","#2D2D2A"], sizes:["XS","S","M","L"], badge:"", img:"https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?w=600&q=80", desc:"Elegant pleated midi skirt in lightweight viscose. Falls beautifully and moves with you. Hidden side zip." },
  { id:9, name:"Premium Leather Belt", category:"accessories", tag:"", price:1299, colors:["#6B4C3B","#2D2D2A","#C4B49A"], sizes:["S","M","L","XL"], badge:"", img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", desc:"Full-grain leather belt with a brushed silver buckle. Ages beautifully. Available in three widths." },
  { id:10, name:"Oversized Linen Shirt", category:"women", tag:"new", price:2799, colors:["#FDFCF9","#C4B49A","#7A8C7B"], sizes:["XS","S","M","L","XL"], badge:"New", img:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80", desc:"A relaxed, oversized linen shirt perfect for layering or wearing as a dress. Drop shoulders, chest pockets." },
  { id:11, name:"Essential Chino Pants", category:"men", tag:"", price:2999, originalPrice:3699, colors:["#C4B49A","#5C5C50","#8B6F5E"], sizes:["S","M","L","XL","XXL"], badge:"Sale", img:"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80", desc:"Slim-fit chino trousers in brushed cotton. Four-pocket design, belt loops, and a clean finished hem." },
  { id:12, name:"Woven Straw Hat", category:"accessories", tag:"new", price:1599, colors:["#C4B49A","#2D2D2A"], sizes:["One Size"], badge:"New", img:"https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80", desc:"Hand-woven natural straw hat with a wide brim and an adjustable inner band. Sun protection meets summer chic." },
];

// ── STATE ──────────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('volt_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('volt_wishlist') || '[]');
let currentFilter = 'all';
let currentModal = null;
let selectedSize = '';
let selectedColor = '';

// ── INIT ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderNewArrivals();
  updateCartUI();
});

// ── PAGE ROUTING ──────────────────────────────────────────────────────
function showPage(page) {
  ['home','shop','sale'].forEach(p => {
    document.getElementById('page-'+p).style.display = p===page ? '' : 'none';
  });
  // Update active nav
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-'+page);
  if (navEl) navEl.classList.add('active');

  if (page === 'shop') renderShop(currentFilter);
  if (page === 'sale') renderSale();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterByCategory(cat) {
  currentFilter = cat;
  const titles = { women:"Women's Collection", men:"Men's Collection", accessories:'Accessories', new:'New Arrivals', linen:'Linen Essentials', all:'All Products', sale:'Sale Items' };
  const titleEl = document.getElementById('shopTitle');
  if (titleEl) {
    const words = (titles[cat]||'All Products').split(' ');
    titleEl.innerHTML = words.slice(0,-1).join(' ') + ' <span>' + words.slice(-1) + '</span>';
  }
  showPage('shop');
  // Sync filter chips
  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.textContent.toLowerCase().trim() === cat || (cat==='all' && c.textContent==='All'));
  });
}

// ── RENDER ────────────────────────────────────────────────────────────
function renderFeatured() {
  const featured = products.slice(0, 4);
  document.getElementById('featuredGrid').innerHTML = featured.map(renderCard).join('');
}

function renderNewArrivals() {
  const newItems = products.filter(p => p.tag === 'new');
  document.getElementById('newArrivalsGrid').innerHTML = newItems.map(renderCard).join('');
}

function renderShop(filter = 'all') {
  let items = products;
  if (filter === 'sale') items = products.filter(p => p.originalPrice);
  else if (filter === 'new') items = products.filter(p => p.tag === 'new');
  else if (filter === 'all') items = products;
  else items = products.filter(p => p.category === filter);
  document.getElementById('shopGrid').innerHTML = items.length ? items.map(renderCard).join('') : '<p style="color:var(--warm-gray);grid-column:1/-1">No items found.</p>';
}

function renderSale() {
  const saleItems = products.filter(p => p.originalPrice);
  document.getElementById('saleGrid').innerHTML = saleItems.map(renderCard).join('');
}

function renderCard(p) {
  const isWish = wishlist.includes(p.id);
  const priceHTML = p.originalPrice
    ? `<span class="price-sale">₹${p.price.toLocaleString()}</span><span class="price-original">₹${p.originalPrice.toLocaleString()}</span>`
    : `<span>₹${p.price.toLocaleString()}</span>`;
  const badgeHTML = p.badge ? `<span class="product-badge ${p.badge.toLowerCase()==='sale'?'sale':p.badge.toLowerCase()==='new'?'new':''}">${p.badge}</span>` : '';
  const colorsHTML = p.colors.map(c => `<div class="color-dot" style="background:${c}" title="${c}"></div>`).join('');

  return `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${badgeHTML}
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="btn-atc" onclick="quickAddToCart(${p.id})">Add to Cart</button>
          <button class="btn-wishlist ${isWish?'active':''}" onclick="toggleWishlist(${p.id},this)" title="Wishlist">♥</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${priceHTML}</div>
        <div class="product-colors">${colorsHTML}</div>
      </div>
    </div>`;
}

// ── CART ──────────────────────────────────────────────────────────────
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function quickAddToCart(id) {
  const product = products.find(p => p.id === id);
  addToCart(product, product.sizes[0], product.colors[0]);
}

function addToCart(product, size, color) {
  const key = `${product.id}-${size}-${color}`;
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty++;
  else cart.push({ key, id:product.id, name:product.name, price:product.price, img:product.img, size, color, qty:1 });
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart ✓`);
}

function updateCartQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('volt_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = total;
  el.classList.toggle('visible', total > 0);
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty.</p><button class="btn-primary" onclick="toggleCart();showPage('shop')" style="margin-top:8px">Start Shopping</button></div>`;
    footer.style.display = 'none';
    return;
  }
  footer.style.display = '';
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Size: ${item.size}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateCartQty('${item.key}', -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.key}', 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart('${item.key}')">✕</button>
    </div>`).join('');
  document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString()}`;
  document.getElementById('cartShipping').textContent = subtotal >= 2499 ? 'Free' : '₹99';
  const total = subtotal + (subtotal >= 2499 ? 0 : 99);
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
}

function checkout() {
  showToast('🎉 Order placed! Thank you for shopping with VŌLT.');
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
}

// ── WISHLIST ──────────────────────────────────────────────────────────
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    showToast('Added to wishlist ♥');
  }
  localStorage.setItem('volt_wishlist', JSON.stringify(wishlist));
}

// ── MODAL ─────────────────────────────────────────────────────────────
function openModal(id) {
  const p = products.find(pr => pr.id === id);
  currentModal = p;
  selectedSize = p.sizes[0];
  selectedColor = p.colors[0];

  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalCat').textContent = p.category.toUpperCase();
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').innerHTML = p.originalPrice
    ? `<span class="price-sale">₹${p.price.toLocaleString()}</span><span class="price-original">₹${p.originalPrice.toLocaleString()}</span>`
    : `<span>₹${p.price.toLocaleString()}</span>`;

  document.getElementById('modalSizes').innerHTML = p.sizes.map((s,i) =>
    `<button class="size-btn ${i===0?'active':''}" onclick="selectSize(this,'${s}')">${s}</button>`
  ).join('');

  document.getElementById('modalColors').innerHTML = p.colors.map((c,i) =>
    `<button class="color-btn ${i===0?'active':''}" style="background:${c};border-color:${c}" onclick="selectColor(this,'${c}')"></button>`
  ).join('');

  document.getElementById('modalAtc').onclick = () => {
    addToCart(p, selectedSize, selectedColor);
    closeProductModal();
  };

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedSize = size;
}

function selectColor(btn, color) {
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedColor = color;
}

function closeModal(e) {
  if (e.target.id === 'modalOverlay') closeProductModal();
}

function closeProductModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── SEARCH ────────────────────────────────────────────────────────────
function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  overlay.classList.toggle('open');
  if (overlay.classList.contains('open')) {
    document.getElementById('searchInput').focus();
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
    document.getElementById('searchResults').innerHTML = '';
    document.getElementById('searchInput').value = '';
  }
}

function handleSearch(query) {
  const results = document.getElementById('searchResults');
  if (!query.trim()) { results.innerHTML = ''; return; }
  const matches = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
  if (!matches.length) {
    results.innerHTML = '<div style="padding:20px;color:var(--warm-gray);font-size:0.88rem">No products found.</div>';
    return;
  }
  results.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="toggleSearch();openModal(${p.id})">
      <img class="search-result-img" src="${p.img}" alt="${p.name}">
      <div>
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">₹${p.price.toLocaleString()} · ${p.category}</div>
      </div>
    </div>`).join('');
}

// Close search on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (document.getElementById('searchOverlay').classList.contains('open')) toggleSearch();
    if (document.getElementById('modalOverlay').classList.contains('open')) closeProductModal();
    if (document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
  }
});

// ── FILTER ────────────────────────────────────────────────────────────
function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderShop(filter);
}

// ── MOBILE NAV ────────────────────────────────────────────────────────
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

// ── NEWSLETTER ────────────────────────────────────────────────────────
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value;
  if (!email || !email.includes('@')) { showToast('Please enter a valid email ✉', '✉'); return; }
  showToast("You're subscribed! Welcome to VŌLT 🎉", '🎉');
  document.getElementById('newsletterEmail').value = '';
}

// ── TOAST ─────────────────────────────────────────────────────────────
let toastTimeout;
function showToast(msg, icon = '✓') {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  document.getElementById('toastIcon').textContent = icon;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}
