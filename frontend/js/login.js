import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'

const login = $("form");
const users = JSON.parse(window.localStorage.getItem("users")) || []

login.on("submit", function (event) {
  event.preventDefault();

  const email = $("#email").val();
  const password = $("#password").val();

  const findUser = users.find((e) =>
    e.email === email && e.password === password
  );

  if (!findUser) {
    alert("Email atau password salah.");
    return;
  }

  const user = {
    fullName: findUser["full-name"],
    email: findUser.email,
    role: findUser.role
  }

  window.localStorage.setItem("currentUser", JSON.stringify(user));

  login.trigger("reset");
  window.location.href = "../public/index.html";
})