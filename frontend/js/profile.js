import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'
import moment from 'https://cdn.jsdelivr.net/npm/moment@2.31.0/+esm'

const currentUser = JSON.parse(window.localStorage.getItem("currentUser")) || null;
const users = JSON.parse(window.localStorage.getItem("users")) || [];

const findUser = users.find((e) => {
  return e.email === currentUser.email;
});

if (currentUser) {
  $(".confirm-check-icon span").text(findUser["full-name"].charAt(0).toUpperCase());
  $("aside h2").text(findUser["full-name"]);
  $("aside > span:first-of-type").text(findUser.email);
  $(".pill span").text(findUser.role);
  $("#start").text(moment(findUser.startDate).format("ddd, DD MMM yyyy"));
  $(".avatar-shadow-edit").text(findUser["full-name"].charAt(0).toUpperCase());
  $("#full-name").val(findUser["full-name"]);
  $("#phone-number").val(findUser["phone-number"]);
  $("#email").val(findUser.email);
}