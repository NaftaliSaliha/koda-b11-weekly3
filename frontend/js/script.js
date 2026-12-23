const menuBtn = document.querySelector("header button:first-of-type")
const menu = document.querySelector(".nav-menu")

console.log(menuBtn)

menuBtn.addEventListener("click", function () {
  if (menu.getAttribute("class").includes("hide")) {
    menu.classList.remove("hide")
  } else {
    menu.classList.add("hide")
  }
})