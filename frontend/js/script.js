// MENU DROPDOWN
const menuBtn = document.querySelector("header button:first-of-type");
const menu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", function () {
  if (menu.getAttribute("class").includes("hide")) {
    menu.classList.remove("hide");
  } else {
    menu.classList.add("hide");
  }
})

// COLLAPSE FILTER
const filterPanel = document.querySelector(".filter-panel");
const collapseBtn = document.querySelector(".filter-collapse-btn");

if (filterPanel && collapseBtn) {
  const filterForm = filterPanel.querySelector(".filter-form");
  const filterNote = filterPanel.querySelector(".filter-note");
  const collapseLabel = collapseBtn.querySelector(".collapse-label");
  const collapseIcon = collapseBtn.querySelector("img");
  let collapse = false;

  collapseBtn.addEventListener("click", () => {
    if (collapse == true) {
      collapse = false;
      filterPanel.classList.remove("collapse");
      filterForm.classList.add("hide");
      filterNote.classList.add("hide");
      collapseLabel.textContent = "Expand";
      collapseIcon.style.transform = "rotate(180deg)";
    } else {
      collapse = true;
      filterPanel.classList.add("collapse");
      filterForm.classList.remove("hide");
      filterNote.classList.remove("hide");
      collapseLabel.textContent = "Collapse";
      collapseIcon.style.transform = "";
    }
  });
}

// SEAT
const seat1 = document.querySelector(".seat-grid > .seat-row:nth-child(4) > .seat-btn:nth-child(5)");
const seat2 = document.querySelector(".seat-grid > .seat-row:nth-child(4) > .seat-btn:nth-child(6)");
const selectedSeat = document.querySelector(".seat-map > p:last-child");
const order = document.querySelector(".order-breakdown > div > span:first-child");
const pricePerSeat = document.querySelector(".order-breakdown > div > span:last-child");
const sum = document.querySelector(".order-breakdown > div:last-child > strong:last-child");
const orderBtn = document.querySelector(".order-sidebar > button:first-of-type");
const span = document.querySelector(".order-sidebar > span:first-of-type");

let total = 0;
let price = 40000;
const seatText = [];

function seatOrder(total, price, seatText) {
  order.textContent = "Seats (" + total + " \u00D7 Rp 40.000)";
  pricePerSeat.textContent = "Rp " + (price * total);
  sum.textContent = "Rp " + (price * total);
  const img = document.createElement("img");
  img.setAttribute("src", "../../assets/icons/credit-card.svg");

  if (total != 0) {
    span.textContent = ""

    span.setAttribute("class", "pill dark-green-pill");
    seatText.forEach(e => {
      const span2 = document.createElement("span");
      span2.textContent = e;

      span.appendChild(span2);
    });

    orderBtn.classList.remove("opacity-5");
    orderBtn.textContent = "Continue to payment";
    orderBtn.prepend(img);
  } else {
    span.textContent = "No seats picked yet";
    span.classList.remove("dark-green-pill");
    span.classList.remove("pill");
    span.classList.add("text-xs");
    span.classList.add("text-light-gray");

    orderBtn.classList.add("opacity-5");
    orderBtn.remove(img);
    orderBtn.textContent = "Select seats to continue";
  }
}

seat1.addEventListener("click", function () {
  if (seat1.getAttribute("class").includes("is-selected") == false) {
    seat1.classList.add("is-selected");
    total += 1;
    selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
    seatText.push("D4");
  } else {
    seat1.classList.remove("is-selected");
    total -= 1;
    if (total == 0) {
      selectedSeat.textContent = "Tap a seat to pick it. Swipe or use arrow keys to move around the map.";
    } else {
      selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
    }
    
    const index = seatText.indexOf("D4")

    if (index != -1) {
      seatText.splice(index, 1);
    }
  }

  seatOrder(total, price, seatText);
})

seat2.addEventListener("click", function () {
  if (seat2.getAttribute("class").includes("is-selected") == false) {
    seat2.classList.add("is-selected");
    total += 1;
    selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
    seatText.push("D5");
  } else {
    seat2.classList.remove("is-selected");
    total -= 1;
    if (total == 0) {
      selectedSeat.textContent = "Tap a seat to pick it. Swipe or use arrow keys to move around the map.";
    } else {
      selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
    }

    const index = seatText.indexOf("D5")

    if (index != -1) {
      seatText.splice(index, 1);
    }
  }

  seatOrder(total, price, seatText);
})