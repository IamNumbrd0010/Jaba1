document.addEventListener("DOMContentLoaded", () => {

    let selections = {
      size: 0,
      flavor: 0,
      frosting: 0,
      drawing: 0,
      writing: 0,
      qty: 1,
      message: "",
      drawingText: "",
      note: ""
    };
    
    /* OPTION SETUP */
    function setupOptions(id) {
      const group = document.getElementById(id);
      if (!group) return;
    
      const items = group.querySelectorAll("div");
    
      items.forEach(item => {
        item.addEventListener("click", () => {
          items.forEach(i => i.classList.remove("active"));
          item.classList.add("active");
    
          selections[id] = parseInt(item.dataset.price);
          selections[id + "Text"] = item.innerText;
    
          // Drawing toggle
          if (id === "drawing") {
            const drawingInput = document.getElementById("drawingText");
    
            if (drawingInput) {
              if (item.dataset.price != "0") {
                drawingInput.style.display = "block";
              } else {
                drawingInput.style.display = "none";
                drawingInput.value = "";
                selections.drawingText = "";
              }
            }
          }
    
          updateTotal();
        });
      });
    }
    
    ["size", "flavor", "frosting", "drawing"].forEach(setupOptions);
    
    /* WRITING */
    const writingInput = document.getElementById("writing");
    
    if (writingInput) {
      writingInput.addEventListener("input", () => {
        let text = writingInput.value.slice(0, 40);
        writingInput.value = text;
    
        let length = text.length;
        let price = 0;
    
        if (length > 0) {
          price = 500;
          if (length > 10) {
            price += (length - 10) * 50;
          }
        }
    
        selections.writing = price;
        selections.message = text;
    
        const priceDisplay = document.getElementById("writingPrice");
        if (priceDisplay) {
          priceDisplay.innerText = "₦" + price.toLocaleString();
        }
    
        updateTotal();
      });
    }
    
    /* DRAWING TEXT */
    const drawingInput = document.getElementById("drawingText");
    
    if (drawingInput) {
      drawingInput.addEventListener("input", () => {
        let text = drawingInput.value.slice(0, 40);
        drawingInput.value = text;
    
        selections.drawingText = text;
      });
    }
    
    /* EXTRA NOTE */
    const noteInput = document.getElementById("note");
    
    if (noteInput) {
      noteInput.addEventListener("input", () => {
        selections.note = noteInput.value;
      });
    }
    
    /* QUANTITY */
    window.changeQty = function(val) {
      selections.qty = Math.max(1, selections.qty + val);
    
      const qtyDisplay = document.getElementById("qty");
      if (qtyDisplay) {
        qtyDisplay.innerText = selections.qty;
      }
    
      updateTotal();
    };
    
    /* TOTAL */
    function updateTotal() {
      const totalEl = document.getElementById("total");
      if (!totalEl) return;
    
      let total =
        (selections.size +
          selections.flavor +
          selections.frosting +
          selections.drawing +
          selections.writing) * selections.qty;
    
      totalEl.innerText = "₦" + total.toLocaleString();
    }
    
    /* ORDER BUTTON */
   
    window.orderNow = function() {
      localStorage.setItem("order", JSON.stringify(selections));
      window.location.href = "summary.html";
    };
    
    /* SUMMARY LOAD */
    function loadSummary() {
      const data = JSON.parse(localStorage.getItem("order"));
    
      if (!data) {
        window.location.href = "index.html";
        return;
      }
    
      const summaryDiv = document.getElementById("summary");
      if (!summaryDiv) return;
    
      let total =
        (data.size +
          data.flavor +
          data.frosting +
          data.drawing +
          data.writing) * data.qty;
    
      summaryDiv.innerHTML = `
        <h3>🧾 Your Order</h3><br>
    
        <strong>Bento Cake</strong><br><br>
        Size: ${data.sizeText || "Not selected"}<br>
Flavor: ${data.flavorText || "Not selected"}<br>
Frosting: ${data.frostingText || "Not selected"}<br><br>
    
        Writing: ${data.message || "None"}<br>
        Drawing: ${data.drawing ? data.drawingText || "Yes (no description)" : "No"}<br>
        Extra Note: ${data.note || "None"}<br><br>
    
        Quantity: ${data.qty}<br><br>
    
        <strong>Total: ₦${total.toLocaleString()}</strong>
      `;
    }
    
    /* SEND TO WHATSAPP */
    window.sendToWhatsApp = function() {
      const data = JSON.parse(localStorage.getItem("order"));
    
      let total =
        (data.size +
          data.flavor +
          data.frosting +
          data.drawing +
          data.writing) * data.qty;
    
      let message = `Hello, I’d like to order:
    
    Bento Cake

    Size: ${data.sizeText || "Not selected"}
Flavor: ${data.flavorText || "Not selected"}
Frosting: ${data.frostingText || "Not selected"}
    
    Writing: ${data.message || "None"}
    Drawing: ${data.drawing ? data.drawingText || "Yes" : "No"}
    Extra Note: ${data.note || "None"}
    
    Quantity: ${data.qty}
    
    Total: ₦${total.toLocaleString()}
    `;
    
      let url = "https://wa.me/2349061307236?text=" + encodeURIComponent(message);
      window.open(url, "_blank");
    };
    
    /* AUTO LOAD SUMMARY PAGE */
    if (window.location.pathname.includes("summary.html")) {
      loadSummary();
    }
    
    /* BACK BUTTON */
    window.goBack = function() {
      window.history.back();
    };
    
    });