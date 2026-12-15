// Shopping bag: logic + slide-out panel. Used on every page.
const Bag = {
  key: "gymshop_bag",
  items: [],
  load() { try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; } },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {} },
  add(id, size, colour, qty = 1) {
    const f = this.items.find(i => i.id === id && i.size === size && i.colour === colour);
    if (f) f.qty += qty; else this.items.push({ id, size, colour, qty });
    this.save();
  },
  setQty(idx, q) { if (q < 1) return this.remove(idx); this.items[idx].qty = q; this.save(); },
  remove(idx) { this.items.splice(idx, 1); this.save(); },
  count() { return this.items.reduce((n, i) => n + i.qty, 0); },
  total(products) { return this.items.reduce((s, i) => s + i.qty * products.find(p => p.id === i.id).price, 0); }
};
if (typeof module !== "undefined") module.exports = Bag;

function photo(src, alt, optional) {
  return `<div class="ph"><img src="${src}" alt="${alt}" loading="lazy" onerror="${optional ? "this.parentNode.remove()" : "this.parentNode.classList.add('missing');this.remove()"}"><span>Photo needed</span></div>`;
}
function money(n) { return "$" + n.toFixed(2); }

function renderBag() {
  const el = document.getElementById("bag-items");
  const badge = document.getElementById("bag-count");
  badge.textContent = Bag.count();
  if (!Bag.items.length) { el.innerHTML = "<p>Your bag is empty.</p>"; }
  else el.innerHTML = Bag.items.map((it, i) => {
    const p = PRODUCTS.find(x => x.id === it.id);
    return `<div class="item">${photo(p.images.front, p.name)}<div class="info"><a href="product.html?id=${p.id}"><b>${p.name}</b></a><br>${it.colour} / ${it.size}<br>${money(p.price)}
      <div><span class="qty"><button data-a="dec" data-i="${i}">−</button><span>${it.qty}</span><button data-a="inc" data-i="${i}">+</button></span>
      <button class="rm" data-a="rm" data-i="${i}">Remove</button></div></div></div>`;
  }).join("");
  document.getElementById("bag-total").textContent = money(Bag.total(PRODUCTS));
}
function openBag(open = true) {
  document.getElementById("bag-drawer").classList.toggle("open", open);
  document.getElementById("bag-overlay").classList.toggle("open", open);
}
function initBag() {
  Bag.load();
  document.body.insertAdjacentHTML("beforeend", `<div id="bag-overlay" class="overlay"></div>
  <aside id="bag-drawer" class="drawer"><h2>Your Bag <button id="bag-close" aria-label="Close">×</button></h2>
  <div class="items" id="bag-items"></div><div class="foot"><div class="total"><span>Total</span><span id="bag-total">$0.00</span></div>
  <button class="btn" id="checkout">Checkout</button></div></aside>`);
  document.getElementById("bag-btn").onclick = () => openBag(true);
  document.getElementById("bag-close").onclick = document.getElementById("bag-overlay").onclick = () => openBag(false);
  document.getElementById("checkout").onclick = () => alert(Bag.items.length ? "Demo site: checkout is not connected." : "Your bag is empty.");
  document.getElementById("bag-items").onclick = e => {
    const b = e.target.closest("button[data-a]"); if (!b) return;
    const i = +b.dataset.i, a = b.dataset.a;
    if (a === "inc") Bag.setQty(i, Bag.items[i].qty + 1);
    if (a === "dec") Bag.setQty(i, Bag.items[i].qty - 1);
    if (a === "rm") Bag.remove(i);
    renderBag();
  };
  renderBag();
}
if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", initBag);
