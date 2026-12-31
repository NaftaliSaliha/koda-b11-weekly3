import { seatPill } from "./utils.js";

const bookingDetail = JSON.parse(window.localStorage.getItem("bookingDetail")) || [];
const data = bookingDetail[bookingDetail.length - 1]

const orderSidebar = document.querySelector(".order-sidebar");
const seatSelected = document.querySelector(".order-sidebar > span:first-of-type");
const order = document.querySelector(".order-breakdown > div > span:first-child");
const subtotal = document.querySelector(".order-breakdown > div > span:last-child");
const discountText = document.querySelector(".order-breakdown > div:nth-child(2) > span:last-child");
const total = document.querySelector(".order-breakdown > div:last-child > strong:last-child");
const label = document.querySelectorAll("label");

seatPill(seatSelected, data.seats);
order.textContent = "Seats (" + data.seatCount + " \u00D7 Rp 40.000)";
subtotal.textContent = "Rp " + data.subtotal.toLocaleString("id-ID");
discountText.textContent = "- Rp " + data.discount.toLocaleString("id-ID");
total.textContent = "Rp " + data.total.toLocaleString("id-ID");

if (data.promo !== "") {
  const alertBox = document.createElement("div");
  alertBox.setAttribute("class", "toast-promo");

  const alertImg = document.createElement("img");
  alertImg.setAttribute("src", "../../assets/icons/check.svg");
  alertImg.setAttribute("alt", "check");

  const alertSpan = document.createElement("span");
  alertBox.appendChild(alertImg);
  alertBox.appendChild(alertSpan);

  alertSpan.textContent = data.promo + " applied, saving Rp " + data.discount.toLocaleString("id-ID");
  
  const a = orderSidebar.children[3];
  orderSidebar.insertBefore(alertBox, a);
}

label.forEach((e) => {
  e.addEventListener("click", function () {
    for (let i = 0; i < label.length; i += 1) {
      label[i].classList.remove("bg-beige");

      const oldCheck = label[i].querySelector("img.ml-auto");
      if (oldCheck) {
        oldCheck.remove();
      }

      label[i].querySelector("div:first-of-type").setAttribute("class", "bg-light-sand");
    }

    e.classList.add("bg-beige");
    e.querySelector("div:first-of-type").setAttribute("class", "bg-cream");
    const imgCheck = document.createElement("img");
    imgCheck.src = "../../assets/icons/check.svg";
    imgCheck.alt = "selected";
    imgCheck.className = "js-check-icon ml-auto";
    e.appendChild(imgCheck);
  });
});