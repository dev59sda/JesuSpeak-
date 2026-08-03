/*====================================
JESUSPEAK SEARCH MODULE
====================================*/

let searchResults = [];

function searchScripture() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const keyword = input.value.trim().toLowerCase();

    if (keyword === "") {
        alert("Enter a word or Bible reference.");
        return;
    }

    searchResults = jesusQuotes.filter(item => {

        return (
            (item.text && item.text.toLowerCase().includes(keyword)) ||
            (item.reference && item.reference.toLowerCase().includes(keyword)) ||
            (item.meaning && item.meaning.toLowerCase().includes(keyword)) ||
            (item.prayer && item.prayer.toLowerCase().includes(keyword))
        );

    });

    displaySearchResults();
}

function displaySearchResults() {

    const box = document.getElementById("searchResults");

    if (!box) return;

    if (searchResults.length === 0) {

        box.innerHTML =
        "<p>No scripture found.</p>";

        box.style.display = "block";

        return;
    }

    let html = "";

    searchResults.forEach((item, index) => {

        html += `
        <div class="search-item"
             onclick="openSearchResult(${index})">

            <strong>${item.reference || ""}</strong><br>
            ${item.text}

        </div>
        <hr>
        `;

    });

    box.innerHTML = html;
    box.style.display = "block";
}

function openSearchResult(index) {

    currentScripture = searchResults[index];

    if (!currentScripture) return;

    const quoteBox =
        document.querySelector(".quote-text");

    const referenceBox =
        document.querySelector(".quote-reference");

    if (quoteBox)
        quoteBox.textContent =
        currentScripture.text;

    if (referenceBox)
        referenceBox.textContent =
        currentScripture.reference || "";

    if (typeof openReflection === "function") {

        localStorage.setItem(
            "selectedQuote",
            JSON.stringify(currentScripture)
        );

    }
}

function clearSearch() {

    const input =
        document.getElementById("searchInput");

    const box =
        document.getElementById("searchResults");

    if (input) input.value = "";

    if (box) {

        box.innerHTML = "";
        box.style.display = "none";

    }

    searchResults = [];
}