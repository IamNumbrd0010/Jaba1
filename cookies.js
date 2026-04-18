let selectedSize = null;
let price = 0;
let qty = 1;
let order = [];

/* SELECT SIZE */
function selectSize(name, p) {
  document.querySelectorAll(".option-btn")
    .forEach(b => b.classList.remove("active"));

  event.target.classList.add("active");

  selectedSize = name;
  price = p;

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
  let text = selectedSize ? `Cookies • ${selectedSize}` : "Nothing selected";

  document.getElementById("previewText").innerText = text;

  let total = price * qty;

  document.getElementById("previewPrice").innerText =
    "₦" + total.toLocaleString();
}

/* ADD */
function addToOrder() {
  if (!selectedSize) return alert("Select a size");

  order.push({
    name: "Cookies",
    size: selectedSize,
    price: price,
    qty: qty
  });

  selectedSize = null;
  price = 0;
  qty = 1;

  document.getElementById("qty").innerText = 1;

  document.querySelectorAll(".option-btn")
    .forEach(b => b.classList.remove("active"));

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
        ${i+1}. Cookies • ${o.size}<br>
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
  localStorage.setItem("cart", JSON.stringify(order));
  window.location.href = "summary.html";
}

/* NAV */
function goTo(p){
  window.location.href = p;
}