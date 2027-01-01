import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'

const regis = $("form");
const users = JSON.parse(window.localStorage.getItem("users")) || [];

regis.on("submit", function (event) {
  event.preventDefault();

  const form = new URLSearchParams($(this).serialize());
  const data = Object.fromEntries(form.entries());
  const startDate = new Date();
  data.role = "customer";
  data.startDate = startDate;

  users.push(data);
  window.localStorage.setItem("users", JSON.stringify(users));
  

  regis.trigger("reset");
  window.location.href = "./login.html";
})