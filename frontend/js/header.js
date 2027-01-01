const currentUser = JSON.parse(window.localStorage.getItem("currentUser")) || null;
const body = document.querySelector("body");
const header = document.querySelector("header");

function createImg(src, alt, cls) {
  const img = document.createElement("img");
  img.setAttribute("src", src);
  img.setAttribute("alt", alt);
  if (cls !== "") {
    img.setAttribute("class", cls);
  }
  return img;
}

function brand(href) {
  const link = document.createElement("a");
  link.setAttribute("class", "brand flex items-center");
  link.setAttribute("href", href);

  const logo = document.createElement("div");
  logo.setAttribute("class", "logo");
  logo.append(createImg("../../assets/icons/film-black.svg", "film", ""));

  const span = document.createElement("span");
  span.textContent = "CinePop";

  link.append(logo, span);
  return link;
}

function navItem(item) {
  const li = document.createElement("li");
  if (item.className) {
    li.className = item.className;
  }

  const link = document.createElement("a");
  link.href = item.href;

  if (item.icon) {
    const altText = item.alt;
    link.append(
      createImg(item.icon, altText, ""),
      document.createTextNode(" " + item.label)
    );
  } else {
    link.textContent = item.label;
  }

  li.append(link);
  return li;
}

function userItem(userData) {
  const li = document.createElement("li");
  li.setAttribute("class", "user-menu relative");

  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.setAttribute("class", "user-pill");

  const avatar = document.createElement("span");
  avatar.setAttribute("class", "user-avatar baloo2");
  avatar.textContent = userData.avatar;

  const info = document.createElement("span");
  info.setAttribute("class", "user-meta");

  const name = document.createElement("strong");
  name.setAttribute("class", "user-name");
  name.textContent = userData.name;

  const role = document.createElement("span");
  role.setAttribute("class", userData.roleClass);
  role.textContent = userData.role;

  info.append(name, role);

  const arrow = createImg("../../assets/icons/arrow-down-brown.svg", "", "user-chevron");
  button.append(avatar, info, arrow);

  const dropdown = document.createElement("div");
  dropdown.setAttribute("class", "user-dropdown hide");

  const profileLink = document.createElement("a");
  profileLink.setAttribute("href", "../user/profile.html");
  profileLink.setAttribute("class", "user-dropdown-item");
  profileLink.append(createImg("../../assets/icons/user-cream.svg", "profile", ""), document.createTextNode("Profile"));

  const logoutBtn = document.createElement("button");
  logoutBtn.setAttribute("type", "button");
  logoutBtn.setAttribute("class", "user-dropdown-item user-logout-btn");
  logoutBtn.append(createImg("../../assets/icons/log-out.svg", "log-out", ""), document.createTextNode("Log out"));

  logoutBtn.addEventListener("click", function () {
    window.localStorage.removeItem("currentUser");
    window.location.href = "../public/index.html";
  });

  dropdown.append(profileLink, logoutBtn);

  button.addEventListener("click", function () {
    const open = !dropdown.classList.contains("hide");
    dropdown.classList.toggle("hide", open);
    li.classList.toggle("is-open", !open);
  });

  li.append(button, dropdown);
  return li;
}

function addAuth(box) {
  box.append(brand("../public/index.html"));

  const btnBox = document.createElement("div");
  btnBox.setAttribute("class", "btn-black-transparant ml-auto");

  const homeLink = document.createElement("a");
  homeLink.setAttribute("href", "../public/index.html");
  homeLink.textContent = "Back to home";
  homeLink.prepend(createImg("../../assets/icons/arrow-left-brown.svg", "arrow-left", ""));
  btnBox.append(homeLink);
  box.append(btnBox);
}

function addMenu(box, roleName, isAllMovies) {
  let brandHref = "../public/index.html";
  let nowShowingClass = "";
  let searchClass = "";
  let adminClass = "";
  let userData = {};

  if (roleName === "public") {
    brandHref = "index.html";
    if (isAllMovies) {
      searchClass = "active-btn";
    } else {
      nowShowingClass = "active-btn";
    }
  } else if (roleName === "user") {
    nowShowingClass = "active-btn";

    let fullName = "Bruce";
    let role = "Customer";

    if (currentUser) {
      fullName = currentUser.fullName;
      role = currentUser.role;
    }

    userData = {
      avatar: fullName.at(0).toUpperCase(),
      name: fullName,
      role: role,
      roleClass: "user-role uppercase"
    };
  } else if (roleName === "admin") {
    adminClass = "active-btn";
    userData = {
      avatar: "A",
      name: "Administrator",
      role: "ADMIN",
      roleClass: "user-role cascadia-mono"
    };
  }

  box.append(brand(brandHref));

  const toggleBtn = document.createElement("button");
  toggleBtn.setAttribute("type", "button");
  toggleBtn.append(createImg("../../assets/icons/menu.svg", "menu", ""));

  const nav = document.createElement("nav");
  nav.setAttribute("class", "nav-menu hide");

  const list = document.createElement("ul");

  if (roleName === "public") {
    list.append(
      navItem({
        href: "index.html",
        icon: "../../assets/icons/film-brown.svg",
        alt: "film",
        label: "Now Showing",
        className: nowShowingClass
      }),
      navItem({
        href: "../public/all-movies.html",
        icon: "../../assets/icons/search-brown.svg",
        alt: "search",
        label: "Search movies",
        className: searchClass
      }),
      navItem({
        href: "../auth/login.html",
        icon: "../../assets/icons/sign-in.svg",
        alt: "log-in",
        label: "Log in",
        className: ""
      }),
      navItem({
        href: "../auth/register.html",
        icon: "../../assets/icons/user-plus-black.svg",
        alt: "sign-up",
        label: "Sign up",
        className: "brown-btn"
      })
    );
  } else {
    list.append(
      navItem({
        href: "../public/index.html",
        icon: "../../assets/icons/film-brown.svg",
        alt: "film",
        label: "Now Showing",
        className: nowShowingClass
      }),
      navItem({
        href: "../public/all-movies.html",
        icon: "../../assets/icons/search-brown.svg",
        alt: "search",
        label: "Search movies",
        className: ""
      })
    );

    if (roleName === "admin") {
      list.append(
        navItem({
          href: "#",
          icon: "../../assets/icons/layout.svg",
          alt: "log-in",
          label: "Admin panel",
          className: adminClass
        })
      );
    } else {
      list.append(
        navItem({
          href: "#",
          icon: "../../assets/icons/tag-brown.svg",
          alt: "log-in",
          label: "My Tickets",
          className: ""
        })
      );
    }

    list.append(userItem(userData));
  }

  nav.append(list);
  box.append(toggleBtn, nav);
}

const container = document.createElement("div");
container.setAttribute("class", "container flex items-center");

if (body.getAttribute("id") === "auth") {
  addAuth(container);
} else if (currentUser) {
  addMenu(container, "user", false);
} else if (body.getAttribute("id") === "admin" || body.getAttribute("id") === "user") {
  addMenu(container, body.getAttribute("id"), false);
} else if (body.getAttribute("id") === "public" || body.getAttribute("id") === "public all-movies") {
  const isAllMovies = body.getAttribute("id") === "public all-movies";
  addMenu(container, "public", isAllMovies);
}

header.replaceChildren(container);

export { brand, navItem }