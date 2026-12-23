// MENU DROPDOWN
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
