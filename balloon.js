let selected = null;
let price = 0;
let qty = 1;
let order = [];

/* SELECT */
function selectBalloon(p) {
  document.querySelectorAll(".cake-item")
    .forEach(i => i.classList.remove("active"));

  event.currentTarget.classList.add("active");

  selected = "Hot Air Balloon Package";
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
  let text = selected || "Nothing selected";

  document.getElementById("previewText").innerText = text;

  let total = price * qty;

  document.getElementById("previewPrice").innerText =
    "₦" + total.toLocaleString();
}

/* ADD */
function addToOrder() {
  if (!selected) return alert("Select the package");

  const message = document.getElementById("message").value;

  order.push({
    type: "Hot Air Balloon",
    name: selected,
    price: price,
    message,
    qty
  });

  selected = null;
  price = 0;
  qty = 1;

  document.getElementById("qty").innerText = 1;
  document.getElementById("message").value = "";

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
        ${o.message ? "Message: " + o.message + "<br>" : ""}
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