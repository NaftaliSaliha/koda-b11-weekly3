const seats = document.querySelectorAll(".seat-grid .seat-btn:not(.is-taken)");
const selectedSeat = document.querySelector(".seat-map > p:last-child");
const order = document.querySelector(".order-breakdown > div > span:first-child");
const pricePerSeat = document.querySelector(".order-breakdown > div > span:last-child");
const discountText = document.querySelector(".order-breakdown > div:nth-child(2) > span:last-child");
const sum = document.querySelector(".order-breakdown > div:last-child > strong:last-child");
const orderBtn = document.querySelector("#payBtn");
const span = document.querySelector(".order-sidebar > span:first-of-type");
const promoForm = document.querySelector(".order-sidebar > form:first-of-type");
const promoInput = document.querySelector('.order-sidebar input[name="promo"]');
const promoBtns = document.querySelectorAll(".order-sidebar button.pill");
const showtimesNote = document.querySelector(".order-sidebar .showtimes-note");

let total = 0;
let price = 40000;
const maxSeats = 8;
const seatText = [];
let promo = "";
let lastDiscount = 0;

const alertBox = document.createElement("div");
alertBox.setAttribute("class", "toast-promo");

const alertImg = document.createElement("img");
alertImg.setAttribute("src", "../../assets/icons/check.svg");
alertImg.setAttribute("alt", "check");

const alertSpan = document.createElement("span");
alertBox.appendChild(alertImg);
alertBox.appendChild(alertSpan);

const orderNotice = document.createElement("div");
const sidebar = orderBtn.parentNode;
sidebar.appendChild(orderNotice);
orderNotice.appendChild(orderBtn);

if (showtimesNote) {
  sidebar.appendChild(showtimesNote);
}

function seatOrder(total, price, seatText) {
  const subtotal = price * total;
  let discount = 0;

  if (total !== 0) {
    if (promo === "POPCORN10") {
      discount = Math.round(subtotal * 0.1);
    } else if (promo === "HEMAT15") {
      if (subtotal < 15000) {
        discount = subtotal;
      } else {
        discount = 15000;
      }
    }
  }

  lastDiscount = discount;
  const finalTotal = subtotal - discount;

  order.textContent = "Seats (" + total + " \u00D7 Rp 40.000)";
  pricePerSeat.textContent = "Rp " + subtotal.toLocaleString("id-ID");

  if (discount > 0) {
    discountText.textContent = "- Rp " + discount.toLocaleString("id-ID");
  } else {
    discountText.textContent = "Rp 0";
  }

  sum.textContent = "Rp " + finalTotal.toLocaleString("id-ID");

  const img = document.createElement("img");
  img.setAttribute("src", "../../assets/icons/credit-card.svg");

  if (total !== 0) {
    span.textContent = "";

    seatText.forEach((e) => {
      const span2 = document.createElement("span");
      span2.textContent = e;
      span2.setAttribute("class", "pill dark-green-pill");
      span.appendChild(span2);
    });

    orderBtn.classList.remove("opacity-5");
    orderBtn.textContent = "Continue to payment";
    orderBtn.prepend(img);
  } else {
    span.textContent = "No seats picked yet";
    span.setAttribute("class", "text-xs text-light-gray");

    orderBtn.classList.add("opacity-5");
    orderBtn.textContent = "Select seats to continue";
  }
}

seats.forEach((seat) => {
  seat.addEventListener("click", function () {
    const row = seat.parentNode.querySelector(".seat-row-label").textContent;
    const label = row + seat.textContent;

    if (seat.getAttribute("class").includes("is-selected") === false) {
      if (total >= maxSeats) {
        selectedSeat.textContent = "Max " + maxSeats + " seats.";
        return;
      }

      seat.classList.add("is-selected");
      total += 1;
      selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
      seatText.push(label);
    } else {
      seat.classList.remove("is-selected");
      total -= 1;

      if (total === 0) {
        selectedSeat.textContent = "Tap a seat to pick it. Swipe or use arrow keys to move around the map.";
      } else {
        selectedSeat.textContent = total + " of 8 seats selected. Prices are per seat.";
      }

      const index = seatText.indexOf(label);
      if (index !== -1) {
        seatText.splice(index, 1);
      }
    }

    seatOrder(total, price, seatText);
  });
});

function applyPromo(code) {
  promo = code.toUpperCase();

  if (promo === "POPCORN10" || promo === "HEMAT15") {
    promoInput.setAttribute("value", promo);
    promoInput.value = promo;
  }

  seatOrder(total, price, seatText);
}

promoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  applyPromo(promoInput.value);

  if (promo !== "") {
    alertSpan.textContent = promo + " applied, saving Rp " + lastDiscount.toLocaleString("id-ID");
    orderNotice.prepend(alertBox);
  }
});

promoBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    applyPromo(btn.querySelector("span").textContent);
  });
});

// Payment
const detail = JSON.parse(window.localStorage.getItem("detail")) || []

orderBtn.addEventListener("click", function (event) {
  event.preventDefault();

  const subtotal = price * total;
  const finalTotal = subtotal - lastDiscount;

  const data = {
    seats: [...seatText],
    seatCount: total,
    pricePerSeat: price,
    subtotal: subtotal,
    promo: promo,
    discount: lastDiscount,
    total: finalTotal
  };

  detail.push(data);
  window.localStorage.setItem("detail", JSON.stringify(detail));
  window.location.href = "./payment.html";
})