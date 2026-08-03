/*====================================
JESUSPEAK APP.JS
Version 3.0 Foundation
====================================*/


let lastIndex = -1;

let matches = [];

let currentQuote = null;


/*====================================
DISPLAY QUOTE
====================================*/

function displayQuote(quote) {

  currentQuote = quote;


  const quoteBox =
    document.getElementById("quote");

  if (quoteBox) {

    quoteBox.textContent =
      quote.text;

  }


  const reference =
    document.getElementById("reference");


  if (reference && quote.reference) {

    reference.textContent =
      `${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;

  }


  const meaning =
    document.getElementById("meaning");

  if (meaning) {

    meaning.textContent =
      quote.meaning;

  }


  const prayer =
    document.getElementById("prayer");

  if (prayer) {

    prayer.textContent =
      quote.prayer;

  }

}


/*====================================
NEXT QUOTE
====================================*/

function nextQuote() {

  let random;


  do {

    random =
      Math.floor(Math.random() * jesusQuotes.length);

  } while (random === lastIndex);


  lastIndex = random;


  displayQuote(
    jesusQuotes[random]
  );

}


/*====================================
DAILY SCRIPTURE
====================================*/

function loadDailyScripture() {


  const today =
    new Date().toDateString();


  const savedDate =
    localStorage.getItem("dailyDate");


  const savedQuote =
    localStorage.getItem("dailyQuote");


  if (savedDate === today && savedQuote) {


    displayQuote(
      JSON.parse(savedQuote)
    );


    return;

  }


  let random;


  do {

    random =
      Math.floor(Math.random() * jesusQuotes.length);

  } while (random === lastIndex);


  lastIndex = random;


  const quote =
    jesusQuotes[random];


  localStorage.setItem(
    "dailyDate",
    today
  );


  localStorage.setItem(
    "dailyQuote",
    JSON.stringify(quote)
  );


  displayQuote(quote);

}


/*====================================
SEARCH JESUS WORDS
====================================*/

function searchQuote() {


  const input =
    document.getElementById("searchInput");


  if (!input) return;


  const keyword =
    input.value.toLowerCase().trim();


  matches = [];


  if (keyword === "") {

    toggleResults(false);

    return;

  }


  matches =
    jesusQuotes.filter(item => {


      return (

        item.text.toLowerCase().includes(keyword) ||

        item.meaning.toLowerCase().includes(keyword) ||

        item.prayer.toLowerCase().includes(keyword)

      );


    });


  showResults();

}


/*====================================
SHOW SEARCH RESULTS
====================================*/

function showResults() {


  const box =
    document.getElementById("searchResults");


  if (!box) return;


  box.innerHTML = "";


  matches.forEach(item => {


    const result =
      document.createElement("div");


    result.className =
      "search-item";


    result.textContent =
      item.text;


    result.onclick =
      function() {

        displayQuote(item);

        toggleResults(false);

      };


    box.appendChild(result);


  });


  toggleResults(true);

}


/*====================================
TOGGLE RESULTS
====================================*/

function toggleResults(show) {


  const box =
    document.getElementById("searchResults");


  if (!box) return;


  box.style.display =
    show ? "block" : "none";

}


/*====================================
SAVE FAVORITE
====================================*/

function saveFavorite() {


  if (!currentQuote) {

    alert("No scripture selected.");

    return;

  }


  let favorites =
    JSON.parse(
      localStorage.getItem("favorites")
    ) || [];


  const exists =
    favorites.some(item =>
      item.text === currentQuote.text
    );


  if (exists) {

    alert("Already saved in favorites.");

    return;

  }


  favorites.push(currentQuote);


  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );


  alert("Saved to favorites.");

}


/*====================================
VIEW FAVORITES
====================================*/

function viewFavorites() {


  const favorites =
    JSON.parse(
      localStorage.getItem("favorites")
    ) || [];


  if (favorites.length === 0) {

    alert("No favorites saved yet.");

    return;

  }


  displayQuote(
    favorites[0]
  );

}


/*====================================
REFLECTION PAGE
====================================*/

function openReflection() {


  window.location.href =
    "reflection.html";

}


/*====================================
POPUP CONTROL
====================================*/

function showPopup(id) {


  const popup =
    document.getElementById(id);


  if (popup) {

    popup.style.display =
      "block";

  }

}


function closePopup(id) {


  const popup =
    document.getElementById(id);


  if (popup) {

    popup.style.display =
      "none";

  }

}


/*====================================
CYBERMISSION CLASSROOM
====================================*/

function proceedToClassroom() {


  window.location.href =
    "https://classroom.google.com";

}

/*====================================
START APP
====================================*/

loadDailyScripture();

