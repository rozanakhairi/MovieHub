const apiKey = "614ad374aec8ffd19b1a818284e9d37c";
const tvDiv = document.getElementById("tv");

async function getAllTV() {
  const res = await fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}&page=1`);
  const res2 = await fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}&page=2`);

  const data1 = await res.json();
  const data2 = await res2.json();

  const allTV = [...data1.results, ...data2.results];

  display(allTV);
}

function display(shows) {
  tvDiv.innerHTML = "";

  shows.forEach(show => {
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

getAllTV();