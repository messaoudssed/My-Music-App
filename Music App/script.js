const searchInput = document.getElementById("search");
const container = document.getElementById("songs-container");
const player = document.getElementById("audio-player");

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Deezer uses a CORS proxy to access their public API
const DEEZER_PROXY = "https://cors-anywhere.herokuapp.com/";
const DEEZER_API = "https://api.deezer.com/search?q=";

searchInput.addEventListener("keyup", async (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (!query) return;

    container.innerHTML = "<p>Loading...</p>";

    try {
      const res = await fetch(`${DEEZER_PROXY}${DEEZER_API}${encodeURIComponent(query)}`);
      const data = await res.json();
      displaySongs(data.data);
    } catch (err) {
      container.innerHTML = "<p>Error fetching songs.</p>";
      console.error(err);
    }
  }
});

function displaySongs(songs) {
  container.innerHTML = "";

  if (songs.length === 0) {
    container.innerHTML = "<p>No results found.</p>";
    return;
  }

  songs.forEach((song) => {
    const card = document.createElement("div");
    card.className = "song-card";
    card.innerHTML = `
      <img src="${song.album.cover_medium}" alt="${song.title}">
      <h3>${song.title}</h3>
      <p>${song.artist.name}</p>
      <button>Play</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      player.src = song.preview;
      player.play();
    });
    container.appendChild(card);
  });
}
