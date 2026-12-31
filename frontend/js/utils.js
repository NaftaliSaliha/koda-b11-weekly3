import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'

function seatPill (span, seatText) {
  span.textContent = "";

  seatText.forEach((e) => {
    const span2 = document.createElement("span");
    span2.textContent = e;
    span2.setAttribute("class", "pill dark-green-pill");
    span.appendChild(span2);
  });
}

function seatPillJQ (span, seatText) {
  span.text("");

  seatText.forEach((e) => {
    const span2 = $("<span>");
    span2.text(e);
    span2.attr("class", "pill dark-green-pill");
    span.append(span2);
  });
}

export {seatPill, seatPillJQ}