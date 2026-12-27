// MENU DROPDOWN
const menuBtn = document.querySelector("header button:first-of-type");
const menu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", function () {
  if (menu.getAttribute("class").includes("hide")) {
    menu.classList.remove("hide");
  } else {
    menu.classList.add("hide");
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

// MOVIE LIST
const movieTable = document.querySelector("#movie-table tbody");
const paginationBar = document.querySelector(".pagination-bar");
const movieCount = document.querySelector(".schedules-filter-field .text-slate");

let movies = [];

function rating(movieId, span) {
  releaseDate(movieId)
    .then((data) => {
      const results = data.results;
      const us = results.find((item) => item.iso_3166_1 === "US");

      let detail = "";

      if (us && Array.isArray(us.release_dates)) {
        detail = us.release_dates.find(
          (e) => e.certification && e.certification.trim()
        );
      }

      if (detail) {
        span.textContent = detail.certification.trim();
      } else {
        span.textContent = "NR";
      }
    })
    .catch(() => {
      span.textContent = "NR";
    });
}

function duration(movieId, span) {
  movieDetail(movieId)
    .then((data) => {
      const results = parseInt(data.runtime, 10);

      if (!results || results <= 0) {
        span.textContent = "-";
        return;
      }

      const hour = Math.floor(results / 60);
      const minute = results % 60;

      if (hour === 0) {
        span.textContent = minute + "m";
      } else {
        span.textContent = hour + "h " + minute + "m";
      }
    })
    .catch(() => {
      span.textContent = "-";
    });
}

const genreStyle = {
  28: { bg: "bg-beige", icon: "thunder.svg" },
  12: { bg: "bg-mist", icon: "compass.svg" },
  16: { bg: "bg-rose", icon: "star.svg" },
  35: { bg: "", icon: "smile.svg" },
  80: { bg: "bg-soft-sage", icon: "shield-black.svg" },
  18: { bg: "bg-light-sand", icon: "feather.svg" },
  10751: { bg: "bg-tan", icon: "love.svg" },
  27: { bg: "bg-soft-beige", icon: "moon.svg" },
  878: { bg: "bg-pale-sage", icon: "chip.svg" },
  53: { bg: "bg-warm-beige", icon: "pulse.svg" },
};

const defaultGenre = {
  bg: "bg-light-sand",
  icon: "tag-black.svg"
};

let genres = [];

function pill(text, className, iconSrc) {
  const pill = document.createElement("span");
  pill.className = "pill " + className;

  if (iconSrc) {
    const icon = document.createElement("img");
    icon.setAttribute("src", iconSrc);
    icon.setAttribute("alt", text);
    pill.appendChild(icon);
  }

  const span = document.createElement("span");
  span.textContent = text;
  pill.appendChild(span);
  return pill;
}

function actionBtn(text, className, iconSrc) {
  const btn = document.createElement("button");
  btn.setAttribute("type", "button");
  btn.className = "action-btn " + className;

  if (iconSrc) {
    const icon = document.createElement("img");
    icon.setAttribute("src", iconSrc);
    icon.setAttribute("alt", text);
    btn.appendChild(icon);
  }

  const span = document.createElement("span");
  span.textContent = text;
  btn.appendChild(span);
  return btn;
}

function createMovie(movie) {
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  const div = document.createElement("div");
  div.setAttribute("class", "schedule-movie-cell");

  const img = document.createElement("img");
  img.setAttribute("class", "schedule-thumb");
  img.setAttribute("alt", "Movie poster");
  img.setAttribute("src", "https://image.tmdb.org/t/p/w500" + movie.poster_path);

  const stack = document.createElement("div");
  stack.setAttribute("class", "schedule-cell-stack");

  const title = document.createElement("strong");
  title.setAttribute("class", "text-charcoal");
  title.textContent = movie.title;

  const info = document.createElement("span");
  info.setAttribute("class", "text-slate");
  const ratingSpan = document.createElement("span");
  const durationSpan = document.createElement("span");

  rating(movie.id, ratingSpan);
  duration(movie.id, durationSpan);

  info.append(ratingSpan, " · ", durationSpan);

  const visible = document.createElement("div");
  visible.className = "pill green-fill-pill";
  const eye = document.createElement("img");
  eye.setAttribute("src", "../../assets/icons/eye.svg");
  eye.setAttribute("alt", "eye-icon");
  const visSpan = document.createElement("span");
  visSpan.textContent = "Visible"
  visible.append(eye, visSpan);

  stack.append(title, info, visible);
  div.append(img, stack);
  td.appendChild(div);

  // =============================================================
  // Categories
  const tdGenres = document.createElement("td");
  const divGenre = document.createElement("div");
  divGenre.className = "flex flex-wrap gap-10";

  const ids = movie.genre_ids || [];
  const moreGenre = ids.length > 2;
  const visibleGenre = ids.slice(0, 2);
  const remaining = ids.length - 2;

  for (let i = 0; i < visibleGenre.length; i++) {
    const id = visibleGenre[i];
    const genre = genres.find((item) => item.id === id);
    const style = genreStyle[id] || defaultGenre;
    let label = "Genre " + id;

    if (genre) {
      label = genre.name;
    }

    const bgClass = style.bg || defaultGenre.bg;

    divGenre.appendChild(
      pill(label, bgClass, "../../assets/icons/" + style.icon)
    );
  }

  if (moreGenre) {
    if (remaining > 0) {
      const morePill = pill("+" + remaining, defaultGenre.bg);
      divGenre.appendChild(morePill);
    }
  }

  tdGenres.appendChild(divGenre);

  // =============================================================
  // Showtime
  const tdShowtime = document.createElement("td");
  const defaultShowtime = document.createElement("div");
  defaultShowtime.setAttribute("class", "schedule-movie-cell");
  const pillShowtime = document.createElement("div");
  pillShowtime.className = "pill brown-fill-pill";
  const spanShowtime = document.createElement("span");
  spanShowtime.textContent = "1 upcoming"

  pillShowtime.append(spanShowtime);
  defaultShowtime.append(pillShowtime);
  tdShowtime.append(defaultShowtime);

  // =============================================================
  // Action Btn
  const tdActions = document.createElement("td");
  const actionsWrap = document.createElement("div");
  actionsWrap.className = "flex flex-wrap gap-10";
  actionsWrap.append(
    actionBtn("View page", "schedules-clear-btn", "../../assets/icons/external-link.svg"),
    actionBtn("Edit", "action-edit-btn", "../../assets/icons/pencil.svg"),
    actionBtn("Hide", "action-edit-btn", "../../assets/icons/eye-slash.svg"),
    actionBtn("Delete", "action-delete-btn", "../../assets/icons/trash-bin.svg")
  );
  tdActions.appendChild(actionsWrap);

  tr.append(td, tdGenres, tdShowtime, tdActions);
  return tr;
}

// Pagination
const limit = 10;
let currentPage = 1;

function pageUrl() {
  const url = new URL(window.location.href);
  const page = url.searchParams.get("page");
  const num = Number(page);

  if (Number.isInteger(num) && num >= 1) {
    return num;
  } else {
    return 1;
  }
}

function setPage(page) {
  const url = new URL(window.location.href);
  url.searchParams.set("page", String(page));
  window.history.pushState({ page: page }, "", url.toString());
}

function allMovies(list, page, limit) {
  const totalPage = Math.max(1, Math.ceil(list.length / limit));
  const defaultPage = Math.min(Math.max(1, page), totalPage);
  const start = (defaultPage - 1) * limit;

  return {
    items: list.slice(start, start + limit),
    currentPage: defaultPage,
    totalPage: totalPage,
  };
}

function paginationBtn(totalPages, activePage) {
  paginationBar.replaceChildren();

  const prevBtn = document.createElement("button");
  prevBtn.setAttribute("type", "button");
  prevBtn.className = "page-btn border-charcoal text-charcoal";

  const prevIcon = document.createElement("img");
  prevIcon.setAttribute("src", "../../assets/icons/arrow-left-black.svg");
  prevIcon.setAttribute("alt", "arrow-left");
  prevBtn.appendChild(prevIcon);

  prevBtn.disabled = activePage <= 1;

  if (prevBtn.disabled) {
    prevBtn.classList.add("opacity-5");
  }

  prevBtn.addEventListener("click", function () {
    moviePerPage(activePage - 1, true);
  });
  paginationBar.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = i;
    if (i === activePage) {
      btn.className = "page-btn is-active";
    } else {
      btn.className = "page-btn border-charcoal text-charcoal";
    }
    btn.addEventListener("click", function () {
      moviePerPage(i, true);
    });
    paginationBar.appendChild(btn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.setAttribute("type", "button");
  nextBtn.className = "page-btn border-charcoal text-charcoal";
  const nextIcon = document.createElement("img");
  nextIcon.setAttribute("src", "../../assets/icons/arrow-right-black.svg");
  nextIcon.setAttribute("alt", "arrow-right");
  nextBtn.appendChild(nextIcon);

  nextBtn.disabled = activePage >= totalPages;
  if (nextBtn.disabled) {
    nextBtn.classList.add("opacity-5");
  }
  nextBtn.addEventListener("click", function () {
    moviePerPage(activePage + 1, true);
  });
  paginationBar.appendChild(nextBtn);
}

function moviePerPage(page, updateUrl) {
  const result = allMovies(movies, page, limit);
  currentPage = result.currentPage;

  if (updateUrl !== false) {
    setPage(currentPage);
  }

  if (movieTable) {
    movieTable.replaceChildren();
    for (let i = 0; i < result.items.length; i++) {
      movieTable.appendChild(createMovie(result.items[i]));
    }
  }

  paginationBtn(result.totalPage, currentPage);
}

async function movie() {
  const dataMovie = await nowPlaying();
  const dataGenre = await genreList();

  movies = dataMovie.results;
  genres = dataGenre.genres;

  const initialPage = pageUrl();
  moviePerPage(initialPage, true);

  if (movieCount) {
    movieCount.textContent = movies.length + " titles in the catalog";
  }
}

window.addEventListener("popstate", function () {
  if (movies.length > 0) {
    const pageHistory = pageUrl();
    moviePerPage(pageHistory, false);
  }
});

movie().catch((err) => console.error(err));