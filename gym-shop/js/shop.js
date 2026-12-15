// Homepage: search, category filters, sorting, product cards.
const CATS = ["All", ...new Set(PRODUCTS.map(p => p.category))];
let cat = decodeURIComponent(location.hash.slice(1)) || "All", q = "", sort = "featured";
if (!CATS.includes(cat)) cat = "All";

function drawShop() {
  document.getElementById("chips").innerHTML = CATS.map(c => `<button class="chip ${c === cat ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
  let list = PRODUCTS.filter(p => (cat === "All" || p.category === cat) &&
    (p.name + " " + p.category + " " + p.colours.join(" ") + " " + p.fabric + " " + p.description).toLowerCase().includes(q));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  document.getElementById("count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
  document.getElementById("grid").innerHTML = list.length ? list.map(p => `<a class="card" href="product.html?id=${p.id}">${photo(p.images.front, p.name)}
    <h3>${p.name}</h3><small>${p.category}</small><div class="price">${money(p.price)}</div></a>`).join("") : "<p>No products match your search.</p>";
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("chips").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { cat = b.dataset.c; location.hash = cat === "All" ? "" : cat; drawShop(); } };
  document.getElementById("search").oninput = e => { q = e.target.value.trim().toLowerCase(); drawShop(); };
  document.getElementById("sort").onchange = e => { sort = e.target.value; drawShop(); };
  drawShop();
});
