const TWICE = "Twice a day, morning and night";
const WASH = "Massage on a wet face, then rinse.";
const TONE = "After face wash, pat gently onto the skin.";
const MOIST = "Apply on face and neck after toner or serum.";
const SUN = "Last step, 15 minutes before going out.";
const SUNTIME = "Every morning; reapply every 2 hours outdoors";

// brand, type, name, price, skin type, how much, how to use, how often
const list = {
  "facewash": ["Masé","Face Wash","Face Wash",299,"All skin types","A coin-sized amount",WASH,TWICE],
  "toner": ["Masé","Toner","Toner",349,"Normal to dry","A few drops",TONE,TWICE],
  "serum": ["Masé","Serum","Serum",499,"All skin types","2 to 3 drops","After toner, spread over face and neck.","Once a day at night"],
  "moisturiser": ["Masé","Moisturiser","Moisturiser",399,"All skin types","A pea to coin-sized amount",MOIST,TWICE],
  "sunscreen": ["Masé","Sunscreen","Sunscreen",349,"All skin types","Two finger lengths",SUN,SUNTIME],
  "lipbalm": ["Masé","Lip Balm","Lip Balm",249,"All skin types","A thin layer","Glide over clean lips.","Whenever lips feel dry"],
  "ceta-wash": ["Cetaphil","Face Wash","Oily Skin Cleanser",799,"Combination to oily, sensitive","A coin-sized amount",WASH,TWICE],
  "cerave-wash": ["CeraVe","Face Wash","Hydrating Facial Cleanser",1500,"Normal to dry","A coin-sized amount",WASH,TWICE],
  "fox-serum": ["Foxtale","Serum","Niacinamide Clarifying Serum",645,"All skin types","2 to 3 drops","After toner, spread over face and neck.","Once or twice a day"],
  "min-serum": ["Minimalist","Serum","Vitamin C 10% Serum",299,"All skin types","2 to 3 drops","After toner, then use sunscreen.","Once a day in the morning"],
  "dk-serum": ["Dot & Key","Serum","Strawberry Niacinamide Serum",599,"All skin types","2 to 3 drops","After toner, spread over face and neck.","Once or twice a day"],
  "dk-sun": ["Dot & Key","Sunscreen","Watermelon Sunscreen SPF 50+",595,"All skin types","Two finger lengths",SUN,SUNTIME],
  "de-sun": ["Deconstruct","Sunscreen","Gel Sunscreen SPF 50",349,"All skin types","Two finger lengths",SUN,SUNTIME],
  "min-sun": ["Minimalist","Sunscreen","SPF 50 Sunscreen",399,"All skin types","Two finger lengths",SUN,SUNTIME],
  "wish-lip": ["WishCare","Lip Balm","Ceramide Tinted Lip Balm SPF 50",299,"All lips","A thin layer","Glide over clean lips.","Through the day; reapply after eating"],
  "new-sheet": ["Masé","Sheet Mask","Hydrating Sheet Mask",99,"All skin types","One sheet","Keep on a clean face, then remove and pat in.","15 to 20 minutes, once or twice a week"],
  "new-clay": ["Masé","Face Mask","Clay Face Mask",349,"Oily and combination","A thin layer","Apply on a clean face, avoid eyes and lips, rinse off.","10 minutes, once a week"],
  "new-rose": ["Masé","Rose Water","Rose Water",149,"All skin types","A few drops","Pat gently onto a clean face.",TWICE],
  "new-aloe": ["Masé","Aloe Gel","Aloe Vera Gel",199,"All skin types","A thin layer","Apply on clean skin.","Once or twice a day"],
  "fox-oil": ["Foxtale","Face Wash","Oil & Acne Control Face Wash",329,"Combination to oily","A coin-sized amount",WASH,"Once or twice a day"],
  "fox-glow": ["Foxtale","Face Wash","Super Glow Face Wash",329,"All skin types","A coin-sized amount",WASH,TWICE],
  "fox-toner": ["Foxtale","Toner","Glow Toner + Setting Spray",445,"All skin types","2 to 3 sprays","Close eyes and mist after face wash or makeup.","Twice a day, or to set makeup"],
  "dk-melon": ["Dot & Key","Toner","Watermelon Pore Tightening Toner",349,"Oily and combination","A few drops",TONE + " Use sunscreen in the daytime.","Once a day at night"],
  "dk-rice": ["Dot & Key","Toner","Rice Water Hydrating Toner",349,"Normal to dry","A few drops",TONE,TWICE],
  "ceta-toner": ["Cetaphil","Toner","Brightness Refresh Toner",750,"All skin types, uneven tone","A few drops",TONE,TWICE],
  "fox-ceramide": ["Foxtale","Moisturiser","Nourishing Ceramide Moisturizer",395,"All skin types","A coin-sized amount",MOIST,TWICE],
  "fox-bright": ["Foxtale","Moisturiser","Brightening Vitamin C Moisturizer",495,"All skin types","A coin-sized amount",MOIST,TWICE],
  "dk-barrier": ["Dot & Key","Moisturiser","Barrier Repair Moisturizer",395,"Dry, combination, sensitive","A coin-sized amount",MOIST,TWICE],
  "ceta-cream": ["Cetaphil","Moisturiser","Moisturising Cream",688,"Dry to normal, sensitive","As needed","Apply on clean skin.","Twice a day or as needed"],
  "ceta-lotion": ["Cetaphil","Moisturiser","Moisturising Lotion 473 ml",1100,"Normal to dry, sensitive","As needed","Apply on face and body.","Twice a day or as needed"],
  "cerave": ["CeraVe","Moisturiser","Moisturizing Cream 453 g",1900,"Normal to dry","As needed","Apply on face and body.","Twice a day or as needed"],
  "fox-sun": ["Foxtale","Sunscreen","Glow Sunscreen SPF 50",545,"All skin types","Two finger lengths",SUN,SUNTIME],
  "fox-lip": ["Foxtale","Lip Balm","Brightening Lip Balm SPF 30",399,"All lips","A thin layer","Glide over clean lips.","Through the day; reapply after eating"]
};

const fullNames = {
  facewash: "Gentle Cleanser Face Wash",
  toner: "Hydrating Toner",
  serum: "Glow Serum",
  moisturiser: "Hydra Soft Moisturiser",
  sunscreen: "Sun Shield Sunscreen"
};

const P = {};
for (const id in list) {
  const [brand, type, name, price, skin, amount, use, often] = list[id];
  P[id] = { brand, type, name, price, skin, amount, use, often, full: fullNames[id] };
}

const getCart = () => JSON.parse(localStorage.getItem("maseCart")) || {};
const title = id => P[id].brand + " " + P[id].name;

function saveCart(cart) {
  localStorage.setItem("maseCart", JSON.stringify(cart));
  showCart();
}

function addToCart(id) {
  id = id || new URLSearchParams(location.search).get("id") || "facewash";
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
}

function removeItem(id) {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
}

function clearCart() {
  if (confirm("Remove all products?")) saveCart({});
}

function showCart() {
  const cart = getCart();
  let count = 0, total = 0, rows = "";
  for (const id in cart) {
    if (!P[id]) continue;
    count += cart[id];
    total += P[id].price * cart[id];
    rows += `<div class="row">
      <img src="${id}.jpg" alt="">
      <div><b>${title(id)}</b><br>₹${P[id].price} × ${cart[id]}</div>
      <button class="add-btn" aria-label="Decrease" onclick="changeQty('${id}', -1)">−</button>
      <b>${cart[id]}</b>
      <button class="add-btn" aria-label="Increase" onclick="changeQty('${id}', 1)">+</button>
      <button class="add-btn" onclick="removeItem('${id}')">Remove</button>
      <button class="add-btn" onclick="location.href='order.html?id=${id}'">Order</button>
    </div>`;
  }
  document.getElementById("count").textContent = count;
  const box = document.getElementById("items");
  if (box) {
    box.innerHTML = rows || "<p>Your cart is empty.</p>";
    document.getElementById("total").textContent = "Total: ₹" + total;
    document.getElementById("clear").hidden = count === 0;
  }
}

// shop page cards
let type = "All", word = "";

function showProducts() {
  for (const [boxId, mase] of [["mase", true], ["others", false]]) {
    const el = document.getElementById(boxId);
    if (!el) return;
    el.innerHTML = Object.keys(P)
      .filter(id => (P[id].brand === "Masé") === mase
        && (type === "All" || P[id].type === type)
        && (title(id) + " " + P[id].type).toLowerCase().includes(word))
      .map(id => `<div class="card">
        <a href="product.html?id=${id}">
          <img src="${id}.jpg" alt="${title(id)}">
          <h3>${mase ? P[id].name : title(id)}</h3>
        </a>
        <p>₹${P[id].price}</p>
        <button class="add-btn" onclick="addToCart('${id}')">Add to Cart +</button>
      </div>`).join("");
    el.parentElement.hidden = !el.innerHTML;
  }
}

function searchProducts(text) {
  word = text.toLowerCase();
  showProducts();
}

function filterType(t) {
  type = t;
  showProducts();
}

const cartLink = document.querySelector(".cart");
cartLink.style.cursor = "pointer";
cartLink.onclick = () => location.href = "cart.html";

window.addEventListener("pageshow", showCart);
showCart();

// Wishlist
const getWish = () => JSON.parse(localStorage.getItem("maseWish")) || [];

function toggleWish(id) {
  const wish = getWish();
  const next = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
  localStorage.setItem("maseWish", JSON.stringify(next));
  showProducts();
  showWishPage();
  showHeart();
}

const heart = id => `<button class="add-btn" aria-label="Wishlist" onclick="toggleWish('${id}')">${getWish().includes(id) ? "♥" : "♡"}</button>`;

// hearts on shop cards
const oldShowProducts = showProducts;
showProducts = function () {
  oldShowProducts();
  document.querySelectorAll("#mase .card, #others .card").forEach(card => {
    const id = card.querySelector("img").getAttribute("src").replace(".jpg", "");
    card.insertAdjacentHTML("beforeend", " " + heart(id));
  });
};

// heart on product page
function showHeart() {
  const btn = document.querySelector(".detail .add-btn");
  if (!btn) return;
  const asked = new URLSearchParams(location.search).get("id");
  let box = document.getElementById("wish-btn");
  if (!box) {
    btn.insertAdjacentHTML("afterend", ' <span id="wish-btn"></span>');
    box = document.getElementById("wish-btn");
  }
  box.innerHTML = heart(P[asked] ? asked : "facewash");
}

// wishlist page
function showWishPage() {
  const el = document.getElementById("wish");
  if (!el) return;
  el.innerHTML = getWish().filter(id => P[id]).map(id => `<div class="card">
    <a href="product.html?id=${id}"><img src="${id}.jpg" alt="${title(id)}"><h3>${title(id)}</h3></a>
    <p>₹${P[id].price}</p>
    <button class="add-btn" onclick="addToCart('${id}')">Add to Cart +</button>
    ${heart(id)}
    </div>`).join("") || `<div style="grid-column: 1 / -1; text-align: center; padding: 40px 10px;">
    <div style="font-size: 55px; color: #b68c8d;">♡</div>
    <p style="font-size: 26px; font-style: italic; margin: 10px 0;">Your glow list is waiting...</p>
    <p>Tap the little heart on anything you love,<br>and we'll keep it safe for you 🌸</p>
    <a href="shop.html" class="shop-btn">Find My Favourites ↗</a>
  </div>`;
}

// menu link on every page
cartLink.insertAdjacentHTML("beforebegin", '<a href="wishlist.html">Wishlist</a>');

// cart icon: trolley
cartLink.firstChild.textContent = "🛒 Cart: ";

showProducts();
showWishPage();
showHeart();
// cart quantity
function changeQty(id, step) {
  const cart = getCart();
  cart[id] = Math.max(1, (cart[id] || 1) + step);
  saveCart(cart);
}
// ===== Shop by Skin Type, Concern, Best Sellers, New, Combos, Offers =====
const CONCERNS = {
  "Acne & Oil": ["fox-oil", "fox-serum", "new-clay", "ceta-wash"],
  "Dryness": ["moisturiser", "fox-ceramide", "ceta-cream", "cerave", "cerave-wash", "dk-rice", "new-sheet", "new-aloe"],
  "Tan & Sun": ["sunscreen", "fox-sun", "dk-sun", "de-sun", "min-sun", "fox-glow"],
  "Dullness / Glow": ["serum", "fox-glow", "fox-bright", "min-serum", "dk-serum", "fox-toner"]
};
const COLLECTIONS = {
  "Best Sellers": ["facewash", "serum", "fox-sun", "min-serum", "dk-barrier"],
  "New Arrivals": ["new-sheet", "new-clay", "new-rose", "new-aloe"],
  "Special Offers": ["toner", "new-rose", "fox-glow", "dk-melon"],
  "Skincare Combos": []
};
const COMBOS = {
  "Daily Basics": ["facewash", "moisturiser", "sunscreen"],
  "Glow Set": ["fox-glow", "min-serum", "fox-sun"],
  "Oil Control Set": ["fox-oil", "dk-melon", "min-sun"]
};

// 10% offer price (all pages)
COLLECTIONS["Special Offers"].forEach(id => {
  P[id].mrp = P[id].price;
  P[id].price = Math.round(P[id].price * 0.9);
});

const pick = { skin: "", concern: "", list: "" };

function addCombo(name) {
  COMBOS[name].forEach(id => addToCart(id));
  alert(name + " added to cart");
}

if (document.getElementById("others")) {
  const menu = (key, label, items) =>
    `<select class="add-btn" onchange="pick.${key} = this.value; showProducts()">
      <option value="">${label}</option>
      ${items.map(x => `<option>${x}</option>`).join("")}
    </select>`;

  document.querySelector(".types").insertAdjacentHTML("afterend",
    `<div class="types">
      ${menu("skin", "Skin Type", ["Dry", "Oily", "Combination", "Sensitive", "Normal"])}
      ${menu("concern", "Skin Concern", Object.keys(CONCERNS))}
      ${menu("list", "Collections", Object.keys(COLLECTIONS))}
    </div>
    <div id="combos" class="grid" hidden>
        ${Object.keys(COMBOS).map(name => `<div class="card combo">
        <div class="combo-imgs">${COMBOS[name].map(id => `<img src="${id}.jpg" alt="${title(id)}">`).join("")}</div>
        <h3>${name}</h3>
        <ul>${COMBOS[name].map(id => `<li>${title(id)}</li>`).join("")}</ul>
        <p class="combo-price">₹${COMBOS[name].reduce((sum, id) => sum + P[id].price, 0)}</p>
        <button class="add-btn" onclick="addCombo('${name}')">Add Combo +</button>
      </div>`).join("")}
    </div>
    <p id="none" hidden>No products found.</p>`);

  const before = showProducts;
  showProducts = function () {
    before();
    const combos = pick.list === "Skincare Combos";
    let shown = 0;
    document.querySelectorAll("#mase .card, #others .card").forEach(card => {
      const id = card.querySelector("img").getAttribute("src").replace(".jpg", "");
      const skin = P[id].skin.toLowerCase();
      const ok = !combos
        && (!pick.skin || skin.includes(pick.skin.toLowerCase()) || skin.includes("all skin"))
        && (!pick.concern || CONCERNS[pick.concern].includes(id))
        && (!pick.list || COLLECTIONS[pick.list].includes(id));
      card.hidden = !ok;
      if (ok) shown++;
      if (P[id].mrp) card.querySelector("p").innerHTML = `<s>₹${P[id].mrp}</s> <b>₹${P[id].price}</b>`;
    });
    for (const boxId of ["mase", "others"]) {
      const el = document.getElementById(boxId);
      el.parentElement.hidden = !el.querySelector(".card:not([hidden])");
    }
    document.getElementById("combos").hidden = !combos;
    document.getElementById("none").hidden = combos || shown > 0;
  };
}

showProducts();
showCart();