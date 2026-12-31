function seatPill (span, seatText) {
  span.textContent = "";

  seatText.forEach((e) => {
    const span2 = document.createElement("span");
    span2.textContent = e;
    span2.setAttribute("class", "pill dark-green-pill");
    span.appendChild(span2);
  });
}

export {seatPill}