let selected = {};
let qty = 1;
let order = [];

/* SELECT */
function selectOption(name, note, price) {
  document.querySelectorAll(".cake-item")
    .forEach(i => i.classList.remove("active"));

  event.currentTarget.classList.add("active");

  selected = { name, note, price };

  updatePreview();
}

/* QTY */
function changeQty(v) {
  qty = Math.max(1, qty + v);
  document.getElementById("qty").innerText = qty;
  updatePreview();
}

/* PREVIEW */
function updatePreview() {
  let text = selected.name || "Nothing selected";

  if (selected.note) text += ` • ${selected.note}`;

  document.getElementById("previewText").innerText = text;

  let total = (selected.price || 0) * qty;

  document.getElementById("previewPrice").innerText =
    "₦" + total.toLocaleString();
}

/* ADD */
function addToOrder() {
  if (!selected.price) return alert("Select a bouquet");

  const caption = document.getElementById("caption").value;

  order.push({
    type: "Money Bouquet",
    ...selected,
    caption,
    qty
  });

  selected = {};
  qty = 1;

  document.getElementById("qty").innerText = 1;
  document.getElementById("caption").value = "";

  document.querySelectorAll(".cake-item")
    .forEach(i => i.classList.remove("active"));

  renderOrder();
  updatePreview();
}

/* RENDER */
function renderOrder() {
  const list = document.getElementById("orderList");
  list.innerHTML = "";

  let total = 0;

  order.forEach((o, i) => {
    let t = o.price * o.qty;
    total += t;

    list.innerHTML += `
      <p>
        ${i+1}. ${o.name}<br>
        ${o.note}<br>
        ${o.caption ? "Caption: " + o.caption + "<br>" : ""}
        Qty: ${o.qty}<br>
        ₦${t.toLocaleString()}
      </p>
    `;
  });

  document.getElementById("total").innerText =
    "Total: ₦" + total.toLocaleString();
}

/* CHECKOUT */
function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  localStorage.setItem("cart", JSON.stringify([...cart, ...order]));

  window.location.href = "summary.html";
}

/* NAV */
function goTo(p){
  window.location.href = p;
}