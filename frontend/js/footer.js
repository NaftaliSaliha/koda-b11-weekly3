import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'
import { brand, navItem } from "./header.js"

const footer = $("footer");

function createDiv(section, num) {
  for (let i = 0; i < num; i++) {
    const div = $("<div>");
    section.append(div);
  }
}

function createSpan(text, cls) {
  const span = $("<span>");
  span.text(text);
  if (cls !== "") {
    span.addClass(cls);
  }
  return span;
}

function creatH2(text, cls) {
  const h2 = $("<h2>");
  h2.text(text);
  h2.addClass(cls);
  return h2;
}

const navExp = $("<nav>");
const list = $("<ul>");

list.append(
  navItem({
    href: "../../pages/public/index.html",
    label: "Now Showing",
  }),
  navItem({
    href: "../../pages/public/all-movies.html",
    label: "Browse all movies",
  }),
  navItem({
    href: "../../auth/login.html",
    label: "Log in",
  }),
  navItem({
    href: "../../auth/register.html",
    label: "Sign up",
  })
)

navExp.append(creatH2("Explore", "uppercase text-beige text-xs"), list);

const navBox = $("<nav>");
const list2 = $("<ul>");

list2.append(
  navItem({
    href: "../../pages/public/index.html",
    label: "Admin panel",
  }),
  navItem({
    href: "../../pages/admin/showtime.html",
    label: "Schedules",
  })
)

navBox.append(creatH2("Box office", "uppercase text-beige text-xs"), list2);

createDiv(footer, 2);
createDiv($("footer > div:first-child"), 1);
$("footer > div:first-child > div:first-child").append(
  brand("../public/index.html"),
  createSpan("Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.", "text-sage-gray w-50")
);
$("footer > div:first-child").append(navExp, navBox);
$("footer > div:last-child").append(createSpan("\u00A9 2026 CinePop.", "text-dark-gray"));