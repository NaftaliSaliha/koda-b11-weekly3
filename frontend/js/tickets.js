import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'
import { seatPillJQ } from "./utils.js";

const ticketDetails = JSON.parse(window.localStorage.getItem("ticketDetails")) || [];

const section = $("section");
section.empty();

ticketDetails.forEach(e => {
  const div = $("<div>").addClass("confirm-ticket");
  const top = $("<div>").addClass("confirm-ticket-top");
  const bottom = $("<div>").addClass("confirm-ticket-bottom");

  const ticketCode = $("<span>").addClass("text-sage-gray font-bold").text("CP-DNKMN9");
  const ticketStatus = $("<div>").addClass("pill bg-cream");
  const check = $("<img>").attr("src", "../../assets/icons/check.svg");
  check.attr("alt", "check");
  const statusText = $("<span>").text("Confirmed");

  const movieTitle = $("<h3>").addClass("font-bold text-charcoal confirm-code").text("Avengers: Doomsday");
  const infoWrap = $("<div>");

  const infoTicket = [
    {
      src: "../../assets/icons/calendar-black.svg",
      alt: "calendar",
      text: "Tue, 22 Dec 2026 · 12:30",
    },
    {
      src: "../../assets/icons/television-black.svg",
      alt: "studio",
      text: "Studio 2 - Velvet Room",
    },
  ];

  const infoBottom = $("<div>").addClass("confirm-price-row");

  if (e.promo !== "") {
    infoTicket.push({
      src: "../../assets/icons/percent-black.svg",
      alt: "promo",
      text: "Promo " + e.promo + " · saved Rp " + e.discount,
    });
  } else {
    infoBottom.addClass("mt-6");
  }

  infoTicket.forEach((item) => {
    const div = $("<div>").addClass("flex gap-2 items-center");
    const img = $("<img>").addClass("h-4 w-4").attr("src", item.src);
    img.attr("alt", item.alt);
    const span = $("<span>").addClass("text-slate").text(item.text);

    div.append(img, span);
    infoWrap.append(div);
  });

  const selectedSeat = $("<div>").attr("id", "selected-seat").addClass("flex flex-row gap-2 confirm-seats");
  seatPillJQ(selectedSeat, e.seats);

  const priceWrap = $("<div>").addClass("flex flex-col");
  const label = $("<span>").addClass("text-slate text-xs space-grotesk uppercase font-bold").text("Total paid");
  const total = $("<strong>").addClass("text-charcoal text-20").text("Rp " + Number(e.total).toLocaleString("id-ID"));

  const viewBtn = $("<button>").attr("type", "button").addClass("action-btn action-edit-btn py-3.5 px-5 text-xs ml-20");
  const dialog = $("#view").get(0);
  const close = $("#close");
  const closeImg = $("#closeImg");

  viewBtn.on("click", function () {
    dialog.showModal();
  })

  close.on("click", function () {
    dialog.close();
  })

  closeImg.on("click", function () {
    dialog.close();
  })

  const viewIcon = $("<img>").attr("src", "../../assets/icons/tag-black.svg");
  viewIcon.attr("alt", "tag")
  viewBtn.append(viewIcon, " View ticket");

  const cancelBtn = $("<button>").attr("type", "button").addClass("action-btn action-delete-btn py-3.5 px-5 text-xs");
  const cancelIcon = $("<img>").attr("src", "../../assets/icons/times-circle.svg");
  cancelIcon.attr("alt", "times-circle");
  cancelBtn.append(cancelIcon, " Cancel");

  priceWrap.append(label, total);
  infoBottom.append(priceWrap, viewBtn, cancelBtn);

  ticketStatus.append(check, statusText);
  top.append(ticketCode, ticketStatus);
  bottom.append(movieTitle, infoWrap, selectedSeat, infoBottom);
  div.append(top, bottom);
  section.append(div);
});