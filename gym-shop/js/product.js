// Product detail page: size/colour selection and Add to Bag.
document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id), box = document.getElementById("detail");
  if (!p) { box.innerHTML = '<p>Product not found. <a href="index.html"><u>Back to shop</u></a></p>'; return; }
  document.title = p.name + " | FitHer";
  let size = null, colour = null;
  const pick = (arr, k) => arr.map(v => `<button data-k="${k}" data-v="${v}">${v}</button>`).join("");
  box.innerHTML = `<div class="gal">${photo(p.images.front, p.name + " front")}${photo(p.images.back, p.name + " back", true)}</div>
  <div><p class="meta"><a href="index.html#${encodeURIComponent(p.category)}"><u>${p.category}</u></a></p><h1>${p.name}</h1><p class="price" style="font-size:1.4rem">${money(p.price)}</p>
  <p>${p.description}</p><p class="meta"><b>Fabric:</b> ${p.fabric}</p>
  <b>Colour</b><div class="opt" id="cols">${pick(p.colours, "colour")}</div>
  <b>Size</b><div class="opt" id="sizes">${pick(p.sizes, "size")}</div>
  <button class="btn" id="add">Add to Bag</button><p class="msg" id="msg"></p></div>`;
  box.onclick = e => {
    const b = e.target.closest("button[data-k]"); if (!b) return;
    b.parentNode.querySelectorAll("button").forEach(x => x.classList.remove("on")); b.classList.add("on");
    if (b.dataset.k === "size") size = b.dataset.v; else colour = b.dataset.v;
  };
  document.getElementById("add").onclick = () => {
    const m = document.getElementById("msg");
    if (!colour || !size) { m.textContent = "Please choose a " + (!colour ? "colour" : "size") + "."; return; }
    Bag.add(p.id, size, colour); renderBag(); m.textContent = ""; openBag(true);
  };
});
