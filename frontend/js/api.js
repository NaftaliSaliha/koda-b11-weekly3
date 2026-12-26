const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NmE5NTk4YWFmM2U2Njk5Nzc0N2Q5YWE1YzI0NTg3MCIsIm5iZiI6MTc5ODI2NTY2Mi43MTI5OTk4LCJzdWIiOiI2YjJmNWIzZTFkMWY2ZDliNzcwNjA5YjAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vwRYi8FPs0ANA3_OwEeRaq4mhHw-jBvAVlf9hwLtKBo'
  }
};

function nowPlaying() {
  return fetch(
    `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1`,
    options
  ).then((res) => res.json());
}

function releaseDate(movieId) {
  return fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/release_dates`,
    options
  ).then((res) => res.json());
}

function movieDetail(movieId) {
  return fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
    options
  ).then((res) => res.json());
}

function genreList() {
  return fetch(
    "https://api.themoviedb.org/3/genre/movie/list?language=en",
    options
  ).then((res) => res.json());
}