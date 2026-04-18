let flavors = [];
let cakeType = null;
let selected = {};
let qty = 1;
let order = [];

/* FLAVORS */
document.querySelectorAll(".flavor").forEach(f => {
  f.onclick = () => {
    f.classList.toggle("active");
    const val = f.innerText;

    if (flavors.includes(val)) {
      flavors = flavors.filter(x => x !== val);
    } else {
      flavors.push(val);
    }

    updatePreview();
  };
});

/* TYPE */
document.querySelectorAll(".type-card").forEach(card => {
  card.onclick = () => {
    document.querySelectorAll(".type-card")
      .forEach(c => c.classList.remove("active"));

    card.classList.add("active");
    cakeType = card.dataset.type;

    selected = {};
    renderOptions();
    updatePreview();
  };
});

/* RENDER OPTIONS */
function renderOptions() {
  const box = document.getElementById("options");
  box.innerHTML = "";

  if (cakeType === "foil") {
    box.innerHTML = `
      <div class="option-btn" onclick="selectOption('size','Small',2000)">Small — ₦2,000</div>
      <div class="option-btn" onclick="selectOption('size','Medium',4000)">Medium — ₦4,000</div>
      <div class="option-btn" onclick="selectOption('size','Maxi',5500)">Maxi — ₦5,500</div>
    `;
  }

  if (cakeType === "bento") {
    box.innerHTML = `
      <div class="option-btn" onclick="selectOption('size','4 inch',8000)">4 inch — ₦8,000</div>
      <div class="option-btn" onclick="selectOption('size','5 inch',12000)">5 inch — ₦12,000</div>
    `;
  }

  if (cakeType === "celebration") {
    box.innerHTML = `
      <h4>Choose Size</h4>
      <div class="size-row">
        <div class="size-pill" onclick="selectSize(6)">6</div>
        <div class="size-pill" onclick="selectSize(7)">7</div>
        <div class="size-pill" onclick="selectSize(8)">8</div>
        <div class="size-pill" onclick="selectSize(9)">9</div>
        <div class="size-pill" onclick="selectSize(10)">10</div>
      </div>

      <div id="layerBox"></div>
    `;
  }
}

/* SIZE */
function selectSize(size) {
  document.querySelectorAll(".size-pill")
    .forEach(p => p.classList.remove("active"));

  event.target.classList.add("active");

  selected.size = size;
  renderLayers();
}

/* LAYERS */
function renderLayers() {
  const box = document.getElementById("layerBox");

  let prices = {
    6: [15000, 30000],
    7: [18000, 36000],
    8: [21000, 42000],
    9: [24000, 48000],
    10: [29000]
  };

  let p = prices[selected.size];

  box.innerHTML = "<h4>Choose Layer</h4>";

  if (p.length === 1) {
    box.innerHTML += `
      <div class="option-btn" onclick="selectLayer('Single',${p[0]})">
        Single — ₦${p[0].toLocaleString()}
      </div>
    `;
  } else {
    box.innerHTML += `
      <div class="option-btn" onclick="selectLayer('Single',${p[0]})">
        Single — ₦${p[0].toLocaleString()}
      </div>
      <div class="option-btn" onclick="selectLayer('2 Layers',${p[1]})">
        2 Layers — ₦${p[1].toLocaleString()}
      </div>
    `;
  }
}

/* SELECT OPTION */
function selectOption(key, name, price) {
  document.querySelectorAll(".option-btn")
    .forEach(b => b.classList.remove("active"));

  event.target.classList.add("active");

  selected[key] = name;
  selected.price = price;

  updatePreview();
}

/* LAYER */
function selectLayer(name, price) {
  document.querySelectorAll("#layerBox .option-btn")
    .forEach(b => b.classList.remove("active"));

  event.target.classList.add("active");

  selected.layer = name;
  selected.price = price;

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
  let text = cakeType || "Nothing selected";

  if (selected.size) text += ` • ${selected.size} inch`;
  if (selected.layer) text += ` • ${selected.layer}`;
  if (flavors.length) text += ` • ${flavors.join(", ")}`;

  document.getElementById("previewText").innerText = text;

  let total = (selected.price || 0) * qty;

  document.getElementById("previewPrice").innerText =
    "₦" + total.toLocaleString();
}

/* ADD */
function addToOrder() {
  if (!selected.price) return alert("Complete selection");

  order.push({
    ...selected,
    flavors: [...flavors],
    qty
  });

  selected = {};
  qty = 1;
  document.getElementById("qty").innerText = 1;

  renderOptions();
  renderOrder();
  updatePreview();
}

/* ORDER */
function renderOrder() {
  const list = document.getElementById("orderList");
  list.innerHTML = "";

  let total = 0;

  order.forEach((o, i) => {
    let t = o.price * o.qty;
    total += t;

    list.innerHTML += `
      <p>
        ${i+1}. ${cakeType} • ${o.size || ""} ${o.layer || ""}<br>
        ${o.flavors.join(", ")} ×${o.qty}<br>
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

function goTo(p){
  window.location.href = p;
}