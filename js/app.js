/*====================================
JESUSPEAK APP.JS
Version 3.5 SYNCHRONIZED
====================================*/

let lastIndex = -1;
let matches = [];
let currentQuote = null;

/*====================================
CORE: DISPLAY QUOTE - NOW SYNCHRONIZED
====================================*/
function displayQuote(quote) {
  if(!quote) return;
  currentQuote = quote;
  
  // SAVE IT SO ALL PAGES CAN READ IT
  localStorage.setItem("js_currentQuote", JSON.stringify(quote));

  // HOME PAGE ELEMENTS
  const quoteBoxHome = document.querySelector(".quote-text");
  if (quoteBoxHome) quoteBoxHome.textContent = quote.text;

  const refBoxHome = document.querySelector(".quote-reference");
  if (refBoxHome && quote.reference) {
    refBoxHome.textContent = `— ${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;
  }

  // REFLECTION PAGE ELEMENTS  
  const quoteBoxRef = document.getElementById("quote");
  if (quoteBoxRef) quoteBoxRef.textContent = quote.text;

  const refBoxRef = document.getElementById("reference");
  if (refBoxRef && quote.reference) {
    refBoxRef.textContent = `${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;
  }

  const meaning = document.getElementById("meaning");
  if (meaning) meaning.textContent = quote.meaning || "Meaning coming soon.";

  const prayer = document.getElementById("prayer");
  if (prayer) prayer.textContent = quote.prayer || "Prayer coming soon.";

  // DIGEST PAGE ELEMENTS
  const loc = document.getElementById("verseLocation");
  if(loc) loc.textContent = `${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;
  
  const qt = document.getElementById("verseQuote");
  if(qt) qt.textContent = quote.text;
}

/*====================================
DAILY SCRIPTURE
====================================*/
function loadDailyScripture() {
  const today = new Date().toDateString();
  const savedDate = localStorage.getItem("dailyDate");
  const savedQuote = localStorage.getItem("dailyQuote");

  if (savedDate === today && savedQuote) {
    displayQuote(JSON.parse(savedQuote));
    return;
  }

  let random;
  do {
    random = Math.floor(Math.random() * jesusQuotes.length);
  } while (random === lastIndex);
  lastIndex = random;

  const quote = jesusQuotes[random];
  localStorage.setItem("dailyDate", today);
  localStorage.setItem("dailyQuote", JSON.stringify(quote));
  displayQuote(quote);
}

/*====================================
REFLECTION + DIGEST ENGINE - NOW SYNCED
====================================*/
function openReflection() {
  if(!currentQuote) return alert("Quote not loaded");
  window.location.href = "reflection.html";
}

function openTodaysDigest() {
  if(!currentQuote) return alert("Quote not loaded");
  const matchingDigest = jesusDigests.find(d => d.id === currentQuote.id);
  if (matchingDigest) {
    localStorage.setItem("js_currentDigest", JSON.stringify(matchingDigest));
    window.location.href = "digest.html";
  } else {
    alert("Digest for this verse is coming soon 🙏");
  }
}

/*====================================
LOAD SAVED QUOTE ON OTHER PAGES
====================================*/
function loadSavedQuoteOnPage() {
    const saved = localStorage.getItem("js_currentQuote");
    if(saved) displayQuote(JSON.parse(saved));
}

/*====================================
THE REST OF YOUR V3 CODE: SEARCH, FAVORITES, POPUP
====================================*/
function nextQuote() { /*... your code ...*/ }
function searchQuote() { /*... your code ...*/ }
function showResults() { /*... your code ...*/ }
function toggleResults(show) { /*... your code ...*/ }
function saveFavorite() { /*... your code ...*/ }
function viewFavorites() { /*... your code ...*/ }
function showPopup(id) { /*... your code ...*/ }
function closePopup(id) { /*... your code ...*/ }
function proceedToClassroom() { window.location.href = "https://classroom.google.com"; }

/*====================================
START APP - AUTO DETECT PAGE
====================================*/
document.addEventListener("DOMContentLoaded", () => {
  if(document.querySelector(".today-card")) { // If we are on Home
    loadDailyScripture();
  } else { // If we are on Reflection or Digest
    loadSavedQuoteOnPage();
    if(document.getElementById("verseLocation")) loadDigestContent(); // If on Digest page
  }
});

function loadDigestContent() {
    const digest = JSON.parse(localStorage.getItem("js_currentDigest"));
    if(!digest) return;
    document.getElementById("exposition").innerHTML = digest.exposition.map(p => `<p>${p}</p>`).join("");
    document.getElementById("livePoints").innerHTML = digest.liveItToday.map(pt => `<p>• ${pt}</p>`).join("");
}