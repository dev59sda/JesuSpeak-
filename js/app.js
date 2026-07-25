let lastIndex = -1;

let matches = [];

let currentQuote = null;

function nextQuote() {
  let random;

  do {
    random = Math.floor(Math.random() * jesusQuotes.length);
  } while (random === lastIndex);

  lastIndex = random;

  const quote = jesusQuotes[random];

  currentQuote = quote;

  document.getElementById("quote").textContent = quote.text;
  document.getElementById("meaning").textContent = quote.meaning;
  document.getElementById("prayer").textContent = quote.prayer;
}

function saveFavorite() {
  const current = {
    text: document.getElementById("quote").textContent,
    meaning: document.getElementById("meaning").textContent,
    prayer: document.getElementById("prayer").textContent
  };

  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  favorites.push(current);

  localStorage.setItem("favorites", JSON.stringify(favorites));

  alert("Quote saved to favorites!");
}

function viewFavorites() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    alert("No favorites saved yet.");
    return;
  }

  console.log(favorites);

  alert("You have " + favorites.length + " saved favorite(s).");
}

function showPopup() {
  document.getElementById("popupOverlay").style.display = "flex";
}

function closePopup() {
  document.getElementById("popupOverlay").style.display = "none";
}

function proceedToClassroom() {
  window.location.href =
    "https://classroom.google.com/c/NzcwNjM5MzYzMzk4?cjc=64zjycpr";
}
function searchQuote() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();

  if (search === "") {
    alert("Please enter a keyword or Bible reference.");
    return;
  }

   matches = jesusQuotes.filter(quote =>
    quote.text.toLowerCase().includes(search) ||
    quote.meaning.toLowerCase().includes(search) ||
    quote.prayer.toLowerCase().includes(search)
  );

  const resultsBox = document.getElementById("searchResults");

  if (matches.length === 0) {
    resultsBox.innerHTML = "<p>No matching sayings found.</p>";
    return;
  }

  let html = "";    

  matches.forEach((quote, index) => {
    html += `
    <div class="search-item" onclick="showQuote(${index})">
    
        <strong>${index + 1}.</strong> ${quote.text}
      </div>
      <hr>
    `;
  });

  resultsBox.innerHTML = html;
  resultsBox.style.display = "block";
  document.getElementById("searchHeader").innerHTML =
`🔍 Search Results (${matches.length}) ▲`;
}

function toggleResults() {
  const results = document.getElementById("searchResults");
  const header = document.getElementById("searchHeader");

  if (results.style.display === "none") {
    results.style.display = "block";
    header.innerHTML = "🔍 Search Results ▲";
  } else {
    results.style.display = "none";
    header.innerHTML = "🔍 Search Results ▼";
  }
}
function showQuote(index) {
  const quote = matches[index];

  currentQuote = quote;
  
document.querySelectorAll(".search-item").forEach(item => {
  item.classList.remove("selected");
});

document.querySelectorAll(".search-item")[index].classList.add("selected");
  document.getElementById("quote").textContent = quote.text;
  document.getElementById("meaning").textContent = quote.meaning;
  document.getElementById("prayer").textContent = quote.prayer;
}

function openReflection() {
  if (currentQuote) {
    localStorage.setItem(
      "selectedQuote",
      JSON.stringify(currentQuote)
    );

    window.location.href = "reflection.html";
  }
}

// Show a quote when the app starts
nextQuote();
function continueReading() {

    const lastBook = localStorage.getItem("lastBook");
    const lastChapter = localStorage.getItem("lastChapter");

    if (!lastBook || !lastChapter) {

        alert("You have not started reading a Gospel yet.");
        return;

    }

    window.location.href =
        "chapter.html?book=" +
        lastBook +
        "&chapter=" +
        lastChapter;

}


