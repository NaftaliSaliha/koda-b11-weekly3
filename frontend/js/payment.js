import { seatPill } from "./utils.js";

const bookingDetail = JSON.parse(window.localStorage.getItem("bookingDetail")) || [];
const data = bookingDetail[bookingDetail.length - 1]

const orderSidebar = document.querySelector(".order-sidebar");
const seatSelected = document.querySelector("#selected-seat");
const order = document.querySelector(".order-breakdown > div > span:first-child");
const subtotal = document.querySelector(".order-breakdown > div > span:last-child");
const discountText = document.querySelector(".order-breakdown > div:nth-child(2) > span:last-child");
const total = document.querySelector("#total");
const label = document.querySelectorAll("label");
const orderBtn = document.querySelector("#pay-btn");
const pConf = document.querySelector(".confirm-hero p");
const payMethod = document.querySelector("#pay-method");
const detailPrice = document.querySelector(".confirm-price-row span");
const detailPriceTotal = document.querySelector(".confirm-price-row strong");

if (orderBtn) {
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

        label[i].querySelector("input").removeAttribute("checked");

        const oldCheck = label[i].querySelector("img.ml-auto");
        if (oldCheck) {
          oldCheck.remove();
        }

        label[i].querySelector("div:first-of-type").setAttribute("class", "bg-light-sand");
      }

      e.classList.add("bg-beige");
      e.querySelector("div:first-of-type").setAttribute("class", "bg-cream");
      const imgCheck = document.createElement("img");
      imgCheck.setAttribute("src", "../../assets/icons/check.svg");
      imgCheck.setAttribute("alt", "selected");
      imgCheck.setAttribute("class", "ml-auto");
      e.appendChild(imgCheck);
    });
  });

  orderBtn.addEventListener("click", function () {
    const selectMethod = Array.from(label).find((e) => {
      const input = e.querySelector("input");
      return Boolean(
        (input.checked)
      );
    });

    if (selectMethod) {
      data.payMethod = selectMethod.querySelector("div:last-of-type > strong").textContent;
    }

    bookingDetail[bookingDetail.length - 1] = data;
    window.localStorage.setItem("bookingDetail", JSON.stringify(bookingDetail));
    window.location.href = "./payment-confirm.html";
  })
} else {
  pConf.textContent = "Booking CP-DNKMN9 is confirmed with " + data.payMethod + ". " + data.seatCount + " seats at 12:30.";
  total.textContent = "Rp " + data.total.toLocaleString("id-ID");
  payMethod.textContent = data.payMethod;
  seatPill(seatSelected, data.seats);
  detailPrice.textContent = data.seatCount + " \u00D7 Rp 40.000 \u2022 " + data.promo + " - Rp " + data.discount.toLocaleString("id-ID");
  detailPriceTotal.textContent = "Rp " + data.total.toLocaleString("id-ID");
}