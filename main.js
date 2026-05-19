const apiKey = "614ad374aec8ffd19b1a818284e9d37c";

const moviesDiv = document.getElementById("movies");
const tvDiv = document.getElementById("tv");
const slider = document.getElementById("slider-container");
const searchInput = document.getElementById("search");

// =========================
//  الجزء اللي بيتحرك
// =========================
async function getTrending() {
  const res = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`);
  const data = await res.json();

  displaySlider(data.results.slice(0, 6));
}

function displaySlider(movies) {
  slider.innerHTML = "";
  

  const loopedMovies = [...movies, ...movies];

  loopedMovies.forEach(movie => {
    const div = document.createElement("div");
    div.classList.add("slide");

    div.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.backdrop_path}" />
      <h3>${movie.title}</h3>
    `;

    div.onclick = () => {
      window.location.href = `details.html?id=${movie.id}&type=movie`;
    };

    slider.appendChild(div);
  });
}

// =========================
//  MOVIES
// =========================
async function getMovies() {
  const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`);
  const data = await res.json();

  displayMovies(data.results.slice(0, 10));
}

function displayMovies(movies) {
  moviesDiv.innerHTML = "";

  movies.forEach(movie => {
    const el = document.createElement("div");

    el.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" />
      <h3>${movie.title}</h3>
    `;

    el.onclick = () => {
      window.location.href = `details.html?id=${movie.id}&type=movie`;
    };

    moviesDiv.appendChild(el);
  });
}

// =========================
//  TV SHOWS
// =========================
async function getTV() {
  const res = await fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}`);
  const data = await res.json();

  displayTV(data.results.slice(0, 20));
}

function displayTV(tvShows) {
  tvDiv.innerHTML = "";

  tvShows.forEach(show => {
    const el = document.createElement("div");

    el.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w200${show.poster_path}" />
      <h3>${show.name}</h3>
    `;

    el.onclick = () => {
      window.location.href = `details.html?id=${show.id}&type=tv`;
    };

    tvDiv.appendChild(el);
  });
}

// =========================
//  SEARCH
// =========================
searchInput.addEventListener("keyup", async (e) => {
  const query = e.target.value.trim();

  if (query.length > 0) {
    const res = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&query=${query}`);
    const data = await res.json();

    const movies = data.results.filter(i => i.media_type === "movie");
    const tv = data.results.filter(i => i.media_type === "tv");

    displayMovies(movies);
    displayTV(tv);
  } else {
    getMovies();
    getTV();
  }
});

// =========================
//   يعرضلي الفانكشنز اللي فوق اول حاجة
// =========================
getTrending();
getMovies();
getTV();