const header = document.querySelector("header");

const div = document.createElement("div");
div.setAttribute("class", "container flex items-center");

const brandLink = document.createElement("a");
brandLink.setAttribute("class", "brand flex items-center");
brandLink.setAttribute("href", "../public/index.html");

const logo = document.createElement("div");
logo.setAttribute("class", "logo");

const logoImg = document.createElement("img");
logoImg.setAttribute("src", "../../assets/icons/film-black.svg");
logoImg.setAttribute("alt", "film");

logo.append(logoImg);

const logoSpan = document.createElement("span");
logoSpan.textContent = "CinePop";

brandLink.append(logo, logoSpan);

if (header.getAttribute("id") === "auth") {
  const btnContainer = document.createElement("div");
  btnContainer.setAttribute("class", "btn-black-transparant ml-auto");

  const homeLink = document.createElement("a");
  homeLink.setAttribute("href", "../public/index.html");
  homeLink.textContent = "Back to home";

  const arrowImg = document.createElement("img");
  arrowImg.setAttribute("src", "../../assets/icons/arrow-left-brown.svg");
  arrowImg.setAttribute("alt", "arrow-left");

  homeLink.prepend(arrowImg);
  btnContainer.append(homeLink);
  div.append(brandLink, btnContainer);
} else if (header.getAttribute("id") === "admin" || header.getAttribute("id") === "user") {
  const btnMenu = document.createElement("button");
  const iconMenu = document.createElement("img");
  iconMenu.setAttribute("src", "../../assets/icons/menu.svg");
  iconMenu.setAttribute("alt", "menu");

  btnMenu.append(iconMenu);

  const divNav = document.createElement("div");
  divNav.setAttribute("class", "nav-menu hide");

  const ulNav = document.createElement("ul");

  let navItems = [];
  let avatarText = "";
  let userNameText = "";
  let userRoleText = "";
  let roleClass = "";

  if (header.getAttribute("id") === "admin") {
    navItems = [
      {
        href: "../public/index.html",
        icon: "../../assets/icons/film-brown.svg",
        alt: "film",
        label: "Now Showing",
        active: false,
      },
      {
        href: "all-movies.html",
        icon: "../../assets/icons/search-brown.svg",
        alt: "search",
        label: "Search movies",
        active: false,
      },
      {
        href: "#",
        icon: "../../assets/icons/layout.svg",
        alt: "log-in",
        label: "Admin panel",
        active: true,
      },
    ];
    avatarText = "A";
    userNameText = "Administrator";
    userRoleText = "ADMIN";
    roleClass = "user-role cascadia-mono";
  } else {
    navItems = [
      {
        href: "../public/index.html",
        icon: "../../assets/icons/film-brown.svg",
        alt: "film",
        label: "Now Showing",
        active: true,
      },
      {
        href: "all-movies.html",
        icon: "../../assets/icons/search-brown.svg",
        alt: "search",
        label: "Search movies",
        active: false,
      },
      {
        href: "#",
        icon: "../../assets/icons/tag-brown.svg",
        alt: "log-in",
        label: "My Tickets",
        active: false,
      },
    ];
    avatarText = "B";
    userNameText = "Bruce";
    userRoleText = "Customer";
    roleClass = "user-role uppercase";
  }

  navItems.forEach((item) => {
    const li = document.createElement("li");
    if (item.active) {
      li.setAttribute("class", "active-btn");
    }

    const link = document.createElement("a");
    link.setAttribute("href", item.href);

    const icon = document.createElement("img");
    icon.setAttribute("src", item.icon);
    icon.setAttribute("alt", item.alt);

    link.append(icon, document.createTextNode(" " + item.label));
    li.append(link);
    ulNav.append(li);
  });

  const userLi = document.createElement("li");
  userLi.setAttribute("class", "user-menu");

  const userBtn = document.createElement("button");
  userBtn.setAttribute("type", "button");
  userBtn.setAttribute("class", "user-pill");

  const avatar = document.createElement("span");
  avatar.setAttribute("class", "user-avatar baloo2");
  avatar.textContent = avatarText;

  const userInfo = document.createElement("span");
  userInfo.setAttribute("class", "user-meta");

  const userName = document.createElement("strong");
  userName.setAttribute("class", "user-name");
  userName.textContent = userNameText;

  const userRole = document.createElement("span");
  userRole.setAttribute("class", roleClass);
  userRole.textContent = userRoleText;

  userInfo.append(userName, userRole);

  const arrowDown = document.createElement("img");
  arrowDown.setAttribute("src", "../../assets/icons/arrow-down-brown.svg");
  arrowDown.setAttribute("alt", "");
  arrowDown.setAttribute("class", "user-chevron");

  userBtn.append(avatar, userInfo, arrowDown);
  userLi.append(userBtn);
  ulNav.append(userLi);

  divNav.append(ulNav);
  div.append(brandLink, btnMenu, divNav);
}

header.append(div);