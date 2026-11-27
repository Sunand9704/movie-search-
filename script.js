const form = document.getElementById("search-form");
const input = document.getElementById("movie-input");
const message = document.getElementById("message");
const results = document.getElementById("results");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = input.value.trim();
  results.innerHTML = "";
  message.textContent = "Searching...";

  try {
    // Free public API (Wikipedia) - no API key needed
    const url =
      "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*" +
      "&generator=search&gsrlimit=12&prop=extracts|pageimages" +
      "&exintro=1&explaintext=1&exsentences=2&piprop=thumbnail&pithumbsize=300" +
      "&gsrsearch=" + encodeURIComponent(name + " film");

    const response = await fetch(url);
    const data = await response.json();

    // When nothing is found, Wikipedia sends no "query" at all
    if (!data.query) {
      message.textContent = 'No movies found for "' + name + '".';
      return;
    }

    const movies = Object.values(data.query.pages).sort((a, b) => a.index - b.index);
    message.textContent = movies.length + ' result(s) for "' + name + '"';

    movies.forEach((movie) => {
      const poster = movie.thumbnail ? `<img src="${movie.thumbnail.source}" alt="${movie.title}">` : "";
      results.innerHTML += `
        <div class="movie">
          ${poster}
          <div>
            <h3>${movie.title}</h3>
            <p>${movie.extract || ""}</p>
          </div>
        </div>`;
    });
  } catch (error) {
    message.textContent = "Something went wrong. Please try again.";
  }
});
