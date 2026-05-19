const apiKey = "614ad374aec8ffd19b1a818284e9d37c";
const detailsDiv = document.getElementById("movie-details");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const type = params.get("type");

async function getDetails() {
  try {
    
    const res = await fetch(`https://api.themoviedb.org/3/${type}/${id}?api_key=${apiKey}`);
    const data = await res.json();

    const creditsRes = await fetch(`https://api.themoviedb.org/3/${type}/${id}/credits?api_key=${apiKey}`);
    const creditsData = await creditsRes.json();

    displayDetails(data, creditsData.cast);

  } catch (error) {
    detailsDiv.innerHTML = `<p>Something went wrong </p>`;
    console.error(error);
  }
}

function displayDetails(data, cast) {
  const title = data.title ;

  detailsDiv.innerHTML = `
    <img src="https://image.tmdb.org/t/p/w300${data.poster_path}" />
    
    <div class="info">
      <h1>${title}</h1>
      <p>${data.overview}</p>
      <p>📅 ${data.release_date}</p>
      <p>⭐ ${data.vote_average}</p>

      <h2>Cast</h2>
      <div class="cast-container">
        ${cast.slice(0, 10).map(actor => `
          <div class="actor">
            <img src="${
              actor.profile_path 
              ? `https://image.tmdb.org/t/p/w200${actor.profile_path}` 
              : 'https://via.placeholder.com/200'
            }" />
            <p>${actor.name}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

getDetails();