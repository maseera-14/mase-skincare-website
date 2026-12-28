(function () {
  const style = document.createElement("style");
  style.textContent = `
    #chat-btn { position: fixed; right: 20px; bottom: 20px; width: 56px; height: 56px; border: 0; border-radius: 50%; background: #735451; color: #fff; font-size: 24px; cursor: pointer; z-index: 20; }
    #chat { position: fixed; right: 20px; bottom: 86px; width: min(400px, calc(100% - 40px)); background: #fffdfb; border: 1px solid #b68c8d; border-radius: 16px; overflow: hidden; z-index: 20; font-size: 15px; }
    #chat-head { padding: 10px 12px; background: #735451; color: #fff; }
    #chat-back { border: 0; background: none; color: #fff; font-size: 20px; cursor: pointer; margin-right: 8px; }
    #chat-log { height: min(420px, 55vh); overflow-y: auto; padding: 12px; }
    #chat-log p { margin: 0 0 10px; padding: 8px 12px; border-radius: 12px; background: #f0e2df; white-space: pre-line; }
    #chat-log p.me { background: #735451; color: #fff; margin-left: 40px; }
    #chat input { width: 100%; border: 0; border-top: 1px solid #b68c8d; padding: 12px; font-family: inherit; }`;
  document.head.appendChild(style);

  document.body.insertAdjacentHTML("beforeend", `
    <div id="chat" hidden>
      <div id="chat-head"><button type="button" id="chat-back" aria-label="Back">←</button> Masé Help</div>
      <div id="chat-log"></div>
      <form id="chat-form"><input id="chat-text" placeholder="Type your doubt and press Enter" autocomplete="off"></form>
    </div>
    <button id="chat-btn" aria-label="Chat">💬</button>`);

  const box = document.getElementById("chat");
  const log = document.getElementById("chat-log");

  function say(text, who) {
    const p = document.createElement("p");
    p.textContent = text;
    p.className = who || "";
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }

  function reply(q) {
    if (/allerg|rash|burn|itch|swell|pregnan|medicine|infection/.test(q))
      return "For this, please stop using any product that irritates your skin and ask a doctor or dermatologist.";

    if (/^(ok|okay|k|seri|fine|good|nice|super|great)\b/.test(q)) return "Great! Any other doubt?";
    if (/thank|^(tq|ty)\b/.test(q)) return "You're welcome! Happy skincare 🌸";
    if (/^(bye|no|nothing)\b/.test(q)) return "Bye! Have a lovely day 🌸";

    const skin = ["dry", "oily", "combination", "sensitive", "normal"].find(s => q.includes(s));
    const types = { "face wash": /face ?wash|cleanser/, "Toner": /toner/, "Serum": /serum/, "Moisturiser": /moist/, "Sunscreen": /sun ?screen|spf/, "Lip Balm": /lip/ };
    const type = Object.keys(types).find(t => types[t].test(q));

    if (/order|buy|delivery/.test(q))
      return "Add products to the cart, open Cart, then click Order Now. Fill your details and send the mail.";
    if (/wishlist/.test(q)) return "Click the ♡ button on a product to save it to your Wishlist.";
    if (/contact|mail/.test(q)) return "You can mail us at masee.mac73@gmail.com";
    if (/routine|step|how.*use|apply/.test(q) && !type)
      return "Routine: Face Wash → Toner → Serum → Moisturiser → Sunscreen (morning).";

    if (type && /how|use|apply|often/.test(q)) {
      const item = Object.values(P).find(x => x.type.toLowerCase() === type.toLowerCase() && x.brand === "Masé");
      return item.amount + ". " + item.use + " " + item.often + ".";
    }

    if (type || skin || /acne|pimple|price/.test(q)) {
      const found = Object.values(P).filter(x => {
        const s = x.skin.toLowerCase();
        return (!type || x.type.toLowerCase() === type.toLowerCase())
          && (!skin || s.includes(skin) || s.includes("all skin"))
          && (!/acne|pimple/.test(q) || /acne|niacinamide/i.test(x.name));
      });
      if (!type && !/acne|pimple/.test(q))
        return "Which product do you need? Face wash, toner, serum, moisturiser, sunscreen or lip balm? Type it with your skin type.";
      if (!found.length) return "Sorry, I could not find a matching product.";
      return found.slice(0, 5).map(x => x.brand + " " + x.name + " - ₹" + x.price).join("\n")
        + "\nPlease do a patch test first.";
    }

    if (/^(hi|hello|hey)\b/.test(q)) return "Hello! Ask me about products, skin type, price or ordering.";
    return "Sorry, I did not understand. Try: 'toner for dry skin', 'how to use serum' or 'how to order'.";
  }

  function closeChat() {
    box.hidden = true;
    log.innerHTML = "";
  }

  document.getElementById("chat-back").onclick = closeChat;
  window.addEventListener("pageshow", closeChat);

  document.getElementById("chat-btn").onclick = () => {
    if (!box.hidden) return closeChat();
    box.hidden = false;
    say("Hi! Any doubt? Try: 'face wash for oily skin'");
  };

  document.getElementById("chat-form").onsubmit = e => {
    e.preventDefault();
    const input = document.getElementById("chat-text");
    const text = input.value.trim();
    if (!text) return;
    say(text, "me");
    say(reply(text.toLowerCase()));
    input.value = "";
  };
})();