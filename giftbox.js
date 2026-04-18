let qty = 1;
let order = [];

/* QTY */
function changeQty(v) {
  qty = Math.max(1, qty + v);
  document.getElementById("qty").innerText = qty;
  updatePreview();
}

/* PREVIEW */
function updatePreview() {
  const budget = document.getElementById("budget").value;
  const items = document.getElementById("items").value;

  let text = "Custom Gift Box";

  if (items) text += ` • ${items}`;

  document.getElementById("previewText").innerText = text;

  let total = (budget || 0) * qty;

  document.getElementById("previewPrice").innerText =
    "₦" + Number(total).toLocaleString();
}

/* LISTEN FOR INPUT */
["budget", "items"].forEach(id => {
  document.getElementById(id).addEventListener("input", updatePreview);
});

/* ADD */
function addToOrder() {
  const budget = document.getElementById("budget").value;
  const items = document.getElementById("items").value;
  const message = document.getElementById("message").value;

  if (!budget) return alert("Enter a budget");

  order.push({
    type: "Gift Box",
    budget,
    items,
    message,
    qty
  });

  // reset
  document.getElementById("budget").value = "";
  document.getElementById("items").value = "";
  document.getElementById("message").value = "";

  qty = 1;
  document.getElementById("qty").innerText = 1;

  renderOrder();
  updatePreview();
}

/* RENDER */
function renderOrder() {
  const list = document.getElementById("orderList");
  list.innerHTML = "";

  let total = 0;

  order.forEach((o, i) => {
    let t = o.budget * o.qty;
    total += t;

    list.innerHTML += `
      <p>
        ${i+1}. Gift Box<br>
        Budget: ₦${Number(o.budget).toLocaleString()}<br>
        Items: ${o.items || "Not specified"}<br>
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