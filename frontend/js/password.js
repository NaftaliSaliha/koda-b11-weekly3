const passwordInput = document.querySelector("#password");
const togglePasswordBtn = document.querySelector(".toggle-password");

if (passwordInput && togglePasswordBtn) {
  const toggleIcon = togglePasswordBtn.querySelector("img");

  togglePasswordBtn.addEventListener("click", function () {
    if (passwordInput.getAttribute("type") === "password") {
      passwordInput.setAttribute("type", "text");
      if (toggleIcon) {
        toggleIcon.setAttribute("src", "../../assets/icons/eye-slash.svg");
      }
    } else {
      passwordInput.setAttribute("type", "password");
      if (toggleIcon) {
        toggleIcon.setAttribute("src", "../../assets/icons/eye.svg");
      }
    }
  });
}