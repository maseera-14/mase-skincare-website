(function () {
  const style = document.createElement("style");
  style.textContent = `
    @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600&display=swap");

    body { background-color: #fbf3ef; }
    body nav { background: rgba(255,249,246,.95); border-bottom: 1px solid #d9b77a; box-shadow: 0 4px 18px #7354511a; }
    .royal-strip { background: linear-gradient(90deg,#735451,#a8757b,#735451); color: #fbe8c8; text-align: center; padding: 9px 10px; font-size: 13px; letter-spacing: 2px; }

    h2 { font-family: "Cormorant Garamond", Georgia, serif; }
    .shop-section h2::after, .contact-section h2::after, .why h2::after, .cart-box h2::after, .order h2::after {
      content: "⸻ ✿ ⸻"; display: block; font-size: 14px; color: #c29a5b; margin-top: 6px; }

    body .shop-section { padding-left: 4%; padding-right: 4%; }
    body .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 270px)); justify-content: center; max-width: 1200px; margin-left: auto; margin-right: auto; gap: 24px; }
    body .card { width: 100%; display: flex; flex-wrap: wrap; justify-content: center; align-content: flex-start; gap: 6px; padding: 14px; background: linear-gradient(#fffdfb,#fdeeed); border: 1px solid #dfc08a; border-radius: 120px 120px 18px 18px; box-shadow: 0 10px 28px #7354511f; }
    body .card[hidden] { display: none !important; }
    body .card > a, body .card > p { width: 100%; }
    body .grid .card > a img, body .grid .card > img { width: 100%; height: auto; aspect-ratio: 1; border-radius: 110px 110px 14px 14px; }
    body #combos .combo { border-radius: 40px 40px 18px 18px; flex-wrap: nowrap; }

    .add-btn, .shop-btn { border: 1px solid #c29a5b; }
    .add-btn:hover { background: #735451; color: #fbe8c8; }

    .contact-section, .why { background: linear-gradient(135deg,#f6dfe0,#fbeee4,#f6dfe0); border-top: 1px solid #dfc08a; }
    footer { border-top: 4px double #d9b77a; }
    .detail > div { background: #fffdfb; border: 1px solid #dfc08a; border-radius: 24px; padding: 24px; }
    .cart-box .row, .order form { border: 1px solid #dfc08a; }
    .order form { background: #fffdfb; border-radius: 28px; padding: 24px; }

    #pop { position: fixed; inset: 0; background: #49363166; display: flex; align-items: center; justify-content: center; z-index: 100; padding: 20px; }
    #pop[hidden] { display: none; }
    #pop-box { width: min(340px, 100%); background: #fffaf7; text-align: center; padding: 26px 20px; border: 2px solid #d9b77a; outline: 1px solid #d9b77a; outline-offset: -8px; border-radius: 160px 160px 24px 24px; box-shadow: 0 20px 50px #0003; }
    #pop-box .flower { display: block; }
    #pop-box b { font: 600 30px "Cormorant Garamond", Georgia, serif; }
    #pop-box small { display: block; font-size: 10px; letter-spacing: 5px; }
    #pop-box img { width: 110px; height: 110px; object-fit: contain; border-radius: 50%; background: #fff; border: 1px solid #d9b77a; margin-top: 12px; }
    #pop-box button { margin: 6px 4px 0; }

    @media (max-width: 650px) {
      body { overflow-x: hidden; }
      body nav { padding: 12px; gap: 10px; }
      body .links { gap: 14px; font-size: 14px; }
      body nav .search { flex: 1 1 100%; }
      .royal-strip { font-size: 11px; letter-spacing: 1px; }
      body .hero { display: block; aspect-ratio: auto; min-height: 0; padding: 300px 16px 30px; background-size: auto 290px; background-position: 70% top; background-color: #f8c9cc; }
      body .hero-content { width: 100%; max-width: none; margin: 0 auto; text-align: center; background: #fffaf7; border: 1px solid #d9b77a; border-radius: 24px; }
      body .types .add-btn { padding: 7px 12px; font-size: 12px; margin: 0; }
      body .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: none; gap: 10px; }
      body #combos { grid-template-columns: minmax(0, 320px); }
      body .card { padding: 8px; border-radius: 80px 80px 14px 14px; }
      body .card h3 { font-size: 14px; }
      body .card .add-btn { padding: 7px 10px; font-size: 12px; margin-top: 0; }
      body .why-row { gap: 12px; }
      body .detail .back { left: 12px; }
    }`;
  document.head.appendChild(style);

  // top ribbon
  document.querySelector("nav").insertAdjacentHTML("afterend",
    '<div class="royal-strip">✿ GENTLE CARE · SOFT SKIN · HAPPY YOU ✿</div>');

  // Wishlist link + trolley on every page
  const links = document.querySelector(".links");
  const cart = links.querySelector(".cart");
  if (!links.querySelector('a[href="wishlist.html"]'))
    cart.insertAdjacentHTML("beforebegin", '<a href="wishlist.html">Wishlist</a>');
  cart.firstChild.textContent = "🛒 Cart: ";
  cart.style.cursor = "pointer";
  cart.onclick = () => location.href = "cart.html";

  // add to cart popup
  document.body.insertAdjacentHTML("beforeend", `
    <div id="pop" hidden><div id="pop-box">
      <span class="flower">✿</span><b>Masé</b><small>SKINCARE</small>
      <img id="pop-img" alt="">
      <p id="pop-text"></p>
      <button class="add-btn" id="pop-cart">View Cart</button>
      <button class="add-btn" id="pop-close">Continue Shopping</button>
    </div></div>`);

  const pop = document.getElementById("pop");
  let timer;

  function showPop(id, text) {
    document.getElementById("pop-img").src = id + ".jpg";
    document.getElementById("pop-text").textContent = text;
    pop.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => pop.hidden = true, 4000);
  }

  document.getElementById("pop-close").onclick = () => pop.hidden = true;
  document.getElementById("pop-cart").onclick = () => location.href = "cart.html";
  pop.onclick = e => { if (e.target === pop) pop.hidden = true; };

  const oldAdd = window.addToCart;
  window.addToCart = function (id) {
    id = id || new URLSearchParams(location.search).get("id") || "facewash";
    oldAdd(id);
    showPop(id, title(id) + " added to your cart ♡");
  };

  if (window.addCombo) {
    window.addCombo = function (name) {
      COMBOS[name].forEach(id => oldAdd(id));
      showPop(COMBOS[name][0], name + " added to your cart ♡");
    };
  }
})();
// royal sides + bigger chatbot
(function () {
  const style = document.createElement("style");
  style.textContent = `
    body .why { position: relative; padding: 50px 20px; }
    body .why h2 { font-size: 40px; margin-top: 0; }
    body .why-row { gap: 22px; }
    body .why-row p { width: 210px; padding: 24px 14px; margin: 0; font-size: 15px; background: #fffaf7; border: 1px solid #d9b77a; outline: 1px solid #ecd7ae; outline-offset: -7px; border-radius: 110px 110px 18px 18px; box-shadow: 0 10px 25px #7354511f; }

    body footer { position: relative; }
    body footer .footer-logo { font: italic 600 36px "Cormorant Garamond", Georgia, serif; color: #fbe8c8; }

    body #chat-btn { width: 74px; height: 74px; font-size: 34px; border: 3px solid #d9b77a; box-shadow: 0 8px 22px #0004; }
    body #chat { bottom: 106px; width: min(460px, calc(100% - 40px)); font-size: 18px; border: 2px solid #d9b77a; }
    body #chat-head { font-size: 20px; padding: 14px; }
    body #chat-log { height: min(460px, 55vh); }
    body #chat input { font-size: 17px; padding: 15px; }

    @media (min-width: 1100px) {
      body .why::before, body .why::after { content: ""; position: absolute; top: 50%; transform: translateY(-50%); width: 180px; height: 240px; background-size: cover; background-position: center; border: 2px solid #d9b77a; outline: 1px solid #d9b77a; outline-offset: 7px; border-radius: 100px 100px 16px 16px; box-shadow: 0 12px 30px #73545133; }
      body .why::before { left: 6%; background-image: url("new-rose.jpg"); }
      body .why::after { right: 6%; background-image: url("new-aloe.jpg"); }
      body footer::before, body footer::after { content: "❦  ✿  ❦"; position: absolute; top: 50%; transform: translateY(-50%); font-size: 34px; color: #d9b77a; }
      body footer::before { left: 10%; }
      body footer::after { right: 10%; }
    }

    @media (max-width: 650px) {
      body #chat-btn { width: 60px; height: 60px; font-size: 28px; }
      body #chat { bottom: 90px; font-size: 16px; }
      body .why-row p { width: 100%; max-width: 260px; }
    }`;
  document.head.appendChild(style);
})();
// aligned filters, satin drapes, footer hearts
(function () {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="190" height="170" font-family="serif">
    <text x="15" y="30" font-size="18" fill="#f3b6bd">♥</text>
    <text x="90" y="55" font-size="24" fill="#d9b77a">✿</text>
    <text x="155" y="25" font-size="12" fill="#fbe8c8">♡</text>
    <text x="45" y="95" font-size="14" fill="#fbe8c8">❀</text>
    <text x="140" y="110" font-size="20" fill="#f3b6bd">♡</text>
    <text x="20" y="150" font-size="22" fill="#e8a7b0">✿</text>
    <text x="100" y="145" font-size="13" fill="#d9b77a">♥</text></svg>`;
  const hearts = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  const style = document.createElement("style");
  style.textContent = `
    body .types { display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); gap: 8px; max-width: 1150px; margin: 0 auto 12px; }
    body .types .add-btn { width: 100%; height: 44px; margin: 0; padding: 0 4px; font-size: 13px; }
    body .types + .types { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 30px; }
    body .types + .types .add-btn { padding: 0 16px; text-align: center; text-align-last: center; }

    @media (min-width: 1100px) {
      body .why::before, body .why::after {
        width: 190px; height: 270px; border: 0; outline: 0; border-radius: 0; box-shadow: none;
        border-top: 10px solid #d9b77a;
        background:
          linear-gradient(transparent 46%, #b8934f 46%, #fbe8c8 50%, #b8934f 54%, transparent 54%),
          repeating-linear-gradient(90deg, #7d3f4c 0, #b56b77 10px, #eab8bd 17px, #b56b77 24px, #7d3f4c 34px);
        clip-path: polygon(0 0, 100% 0, 92% 25%, 70% 46%, 68% 54%, 85% 75%, 100% 100%, 0 100%, 15% 75%, 32% 54%, 30% 46%, 8% 25%);
        filter: drop-shadow(0 10px 10px #73545155);
      }
      body footer::before, body footer::after {
        content: ""; top: 0; bottom: 0; width: 28%; transform: none; background: ${hearts};
      }
      body footer::before { left: 0; }
      body footer::after { right: 0; }
    }

    @media (max-width: 1000px) {
      body .types { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    @media (max-width: 650px) {
      body .types { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      body .types + .types { grid-template-columns: minmax(0, 260px); justify-content: center; }
    }`;
  document.head.appendChild(style);
})();
// gold oval quotes (replaces drapes)
(function () {
  const style = document.createElement("style");
  style.textContent = `
    @media (min-width: 1100px) {
      body .why::before, body .why::after {
        width: 180px; height: 250px; display: flex; align-items: center; justify-content: center;
        white-space: pre; text-align: center;
        font: italic 600 30px/1.5 "Cormorant Garamond", Georgia, serif; color: #8a5a57;
        background: radial-gradient(#fffdfb 55%, #fbe9e4);
        clip-path: none; filter: none;
        border: 1px solid #c9a35f; border-radius: 50%;
        box-shadow: 0 0 0 7px #fbeee8, 0 0 0 8px #d9b77a, 0 14px 30px #73545126;
      }
      body .why::before { content: "✿\\A Bloom\\A Gently\\A ♡"; }
      body .why::after { content: "✿\\A Glow\\A Daily\\A ♡"; }
    }`;
  document.head.appendChild(style);
})();
// royal 3-column footer on every page
(function () {
  let foot = document.querySelector("footer");
  if (!foot) {
    foot = document.createElement("footer");
    document.body.appendChild(foot);
  }

  foot.innerHTML = `
    <div class="f-cols">
      <div><h4>Quick Links</h4>
        <a href="index.html">Home</a><a href="shop.html">Shop</a>
        <a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a></div>
      <div class="f-mid"><span>✿</span><div class="footer-logo">Masé Skincare</div>
        <p>Nature's touch, everyday glow.</p>
        <a href="mailto:masee.mac73@gmail.com">masee.mac73@gmail.com</a></div>
      <div><h4>Daily Ritual</h4>
        <p>Cleanse</p><p>Tone</p><p>Hydrate</p><p>Protect</p></div>
    </div>
    <p class="f-note">© 2026 Masé Skincare. All rights reserved.<br>
      Demo project only. Other brand names and photos belong to their respective owners.</p>`;

  const style = document.createElement("style");
  style.textContent = `
    body footer { position: relative; z-index: 1; margin-top: 30px; padding: 40px 6% 20px; background: linear-gradient(135deg,#4a1726,#6e2a3c,#4a1726); color: #fbe8c8; border-top: 6px double #e2bd76; }
    body .f-cols { display: grid; grid-template-columns: 1fr 1.4fr 1fr; gap: 20px; max-width: 1150px; margin: 0 auto; align-items: stretch; }
    body .f-cols > div { border: 1px solid #e2bd76; border-radius: 120px 120px 16px 16px; padding: 30px 14px 22px; }
    body .f-cols h4, body .f-mid span { display: block; margin: 0 0 10px; color: #e2bd76; font: italic 600 26px "Cormorant Garamond", Georgia, serif; }
    body .f-cols a { display: block; color: #fbe8c8; text-decoration: none; line-height: 2; }
    body .f-cols a:hover { color: #fff; text-decoration: underline; }
    body .f-cols p { margin: 0; font-size: 15px; line-height: 2; }
    body footer .f-note { margin: 24px 0 0; font-size: 12px; opacity: .85; }
    @media (max-width: 650px) {
      body .f-cols { grid-template-columns: 1fr; max-width: 300px; }
      body .f-cols > div { border-radius: 80px 80px 16px 16px; }
    }`;
  document.head.appendChild(style);
})();
// mobile: full banner
(function () {
  const style = document.createElement("style");
  style.textContent = `
    @media (max-width: 650px) {
      body .hero { background-size: 100% auto; background-position: top center; padding: calc(56vw + 16px) 14px 30px; }
    }`;
  document.head.appendChild(style);
})();
// mobile: neat cart page
(function () {
  const style = document.createElement("style");
  style.textContent = `
    @media (max-width: 650px) {
      body .cart-box { padding: 20px 12px 50px; }
      body .cart-box .back { left: 12px; top: 20px; }
      body .row { gap: 8px; }
      body .row img { width: 64px; }
      body .row div { flex: 1 1 calc(100% - 80px); }
      body .row .add-btn { margin: 0; padding: 8px 13px; font-size: 13px; }
    }`;
  document.head.appendChild(style);
})();