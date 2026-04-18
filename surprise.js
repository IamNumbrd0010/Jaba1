
/* SAVE OCCASION */
function selectOccasion(val) {
    document.querySelectorAll(".type-card")
      .forEach(c => c.classList.remove("active"));
  
    event.target.classList.add("active");
  
    localStorage.setItem("occasion", val);
  }
  
  /* SAVE MESSAGE + DATE */
  function saveExtras() {
    const msg = document.getElementById("message").value;
    const date = document.getElementById("date").value;
  
    localStorage.setItem("message", msg);
    localStorage.setItem("date", date);
  
    alert("Saved ✨ Now pick your surprise");
  }
  
  /* NAV */
  function goTo(p) {
    window.location.href = p;
  }