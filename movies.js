const apiKey = "614ad374aec8ffd19b1a818284e9d37c";
const moviesDiv = document.getElementById("movies");

async function getAllMovies() {
  const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=1`);
  const res2 = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=2`);
  const res3 = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=3`);

  const data1 = await res.json();
  const data2 = await res2.json();
  const data3 = await res3.json();

  const allMovies = [...data1.results, ...data2.results, ...data3.results];

  display(allMovies);
}

function display(movies) {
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

getAllMovies();