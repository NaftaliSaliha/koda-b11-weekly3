import $ from 'https://cdn.jsdelivr.net/npm/jquery@4.1.0/+esm'
import moment from 'https://cdn.jsdelivr.net/npm/moment@2.31.0/+esm'

const currentUser = JSON.parse(window.localStorage.getItem("currentUser")) || null;
const users = JSON.parse(window.localStorage.getItem("users")) || [];

function getLoginData() {
  const findUser = users.find((e) => {
    return e.email === currentUser.email;
  });

  if (currentUser) {
    $(".confirm-check-icon span").text(findUser["full-name"].charAt(0).toUpperCase());
    $("aside h2").text(findUser["full-name"]);
    $("aside > div:first-child > span:first-of-type").text(findUser.email);
    $(".pill span").text(findUser.role);
    $("#start").text(moment(findUser.startDate).format("ddd, DD MMM yyyy"));
    $(".avatar-shadow-edit").text(findUser["full-name"].charAt(0).toUpperCase());
    $("#full-name").val(findUser["full-name"]);
    $("#phone-number").val(findUser["phone-number"]);
    $("#email").val(findUser.email);
  }
}

getLoginData();

// Forms
const personalForm = $("#personal-form");
const emailForm = $("#email-form");
const passwordForm = $("#password-form");

function updateUser() {
  window.localStorage.setItem("users", JSON.stringify(users));
  if (currentUser) {
    window.localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }
}

function findUserIndex() {
  if (!currentUser) {
    return -1;
  }

  return users.findIndex(function (user) {
    return user.email === currentUser.email;
  });
}

personalForm.on("submit", function (event) {
  event.preventDefault();

  const fullName = $("#full-name").val();
  const phoneNumber = $("#phone-number").val();

  if (fullName.length < 2 || fullName.length > 50) {
    return;
  }

  if (currentUser) {
    currentUser["full-name"] = fullName;
    currentUser.fullName = fullName;
    currentUser.phoneNumber = phoneNumber;

    const ind = findUserIndex();
    if (ind !== -1) {
      users[ind]["full-name"] = fullName;
      users[ind].fullName = fullName;
      users[ind].phoneNumber = phoneNumber;
    }

    updateUser();
    getLoginData();
  }
});

emailForm.on("submit", function (event) {
  event.preventDefault();

  const newEmail = $("#new-email").val().trim();
  const currentPassword = $("#password").val();

  if (!newEmail || !currentUser) {
    return;
  }

  const ind = findUserIndex();

  if (users[ind].password !== currentPassword) {
    return;
  }

  currentUser.email = newEmail;
  users[ind].email = newEmail;

  updateUser();
  emailForm.trigger("reset");
  getLoginData();
});

passwordForm.on("submit", function (event) {
  event.preventDefault();

  const oldPassword = $("#current-password").val();
  const newPassword = $("#new-password").val();
  const confirmPassword = $("#confirm-password").val();

  if (!currentUser || newPassword.length < 6 || newPassword !== confirmPassword) {
    return;
  }

  const ind = findUserIndex();

  if (users[ind].password !== oldPassword) {
    return;
  }

  currentUser.password = newPassword;
  users[ind].password = newPassword;

  updateUser();
  passwordForm.trigger("reset");
});