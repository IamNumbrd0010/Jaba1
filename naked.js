let selectedCake = null;
let selectedPrice = 0;
let qty = 1;
let selectedFlavors = [];
let order = [];

/* SELECT CAKE */
document.querySelectorAll(".cake-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".cake-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    selectedCake = item.dataset.name;
    selectedPrice = parseInt(item.dataset.price);
    updatePreview();
  });
  selectedCake = null;
selectedPrice = 0;

document.querySelectorAll(".cake-item").forEach(i => i.classList.remove("active"));
});

/* FLAVORS */
document.querySelectorAll(".flavor").forEach(f => {
  f.addEventListener("click", () => {
    f.classList.toggle("active");

    const text = f.innerText;

    if (selectedFlavors.includes(text)) {
      selectedFlavors = selectedFlavors.filter(fl => fl !== text);
    } else {
      selectedFlavors.push(text);
    }
  });
});

/* QUANTITY */
function changeQty(val) {
    qty = Math.max(1, qty + val);
    document.getElementById("qty").innerText = qty;
    updatePreview();
  }
// previewprice
function updatePreview() {
    if (!selectedPrice) {
      document.getElementById("previewPrice").innerText = "₦0";
      return;
    }
  
    let total = selectedPrice * qty;
    document.getElementById("previewPrice").innerText =
      "₦" + total.toLocaleString();
  }

/* ADD TO ORDER */
function addToOrder() {
  if (!selectedCake) return alert("Select a cake");
  if (selectedFlavors.length === 0) return alert("Select at least one flavor");

  order.push({
    name: selectedCake,
    price: selectedPrice,
    flavors: [...selectedFlavors],
    qty: qty
  });
  qty = 1;
document.getElementById("qty").innerText = qty;
updatePreview();

  selectedFlavors = [];
  document.querySelectorAll(".flavor").forEach(f => f.classList.remove("active"));

  renderOrder();
}

/* RENDER ORDER */
function renderOrder() {
  const list = document.getElementById("orderList");
  list.innerHTML = "";

  let total = 0;

  order.forEach((item, index) => {
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    list.innerHTML += `
      <p>
        <strong>${index + 1}. ${item.name}</strong><br>
        Flavor: ${item.flavors.join(", ")}<br>
        Qty: ${item.qty}<br>
        = ₦${itemTotal.toLocaleString()}
      </p>
    `;
  });

  document.getElementById("total").innerText = "Total: ₦" + total.toLocaleString();
}

/* CHECKOUT */
function checkout() {
  if (order.length === 0) return alert("Add something first");

  localStorage.setItem("cart", JSON.stringify(order));
  window.location.href = "summary.html";
}

/* NAV */
function goTo(page) {
  window.location.href = page;
}