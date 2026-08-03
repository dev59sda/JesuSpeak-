/*====================================
JESUSPEAK SCRIPTURE ENGINE V3.1
Daily Scripture + Reflection
====================================*/

let currentScripture = null;

/*====================================
LOAD DAILY SCRIPTURE
====================================*/

function loadDailyScripture() {

    if (typeof jesusQuotes === "undefined" || jesusQuotes.length === 0) {
        console.error("jesusQuotes not loaded.");
        return;
    }

    const today = new Date().toDateString();

    const savedDay = localStorage.getItem("dailyDay");
    const savedQuote = localStorage.getItem("dailyQuote");

    if (savedDay === today && savedQuote) {

        currentScripture = JSON.parse(savedQuote);

    } else {

        const index =
            Math.floor(Date.now() / 86400000) % jesusQuotes.length;

        currentScripture = jesusQuotes[index];

        localStorage.setItem(
            "dailyDay",
            today
        );

        localStorage.setItem(
            "dailyQuote",
            JSON.stringify(currentScripture)
        );
    }

    displayDailyScripture();

}

/*====================================
DISPLAY DAILY SCRIPTURE
====================================*/

function displayDailyScripture() {

    if (!currentScripture) return;

    const quote =
        document.querySelector(".quote-text");

    const reference =
        document.querySelector(".quote-reference");

    if (quote) {

        quote.textContent =
            currentScripture.text;

    }

    if (reference && currentScripture.reference) {

        const ref =
            currentScripture.reference;

        reference.textContent =
            `— ${ref.book} ${ref.chapter}:${ref.verses.join(", ")}`;

    }

}

/*====================================
OPEN TODAY'S INSIGHT
====================================*/

function openReflection() {

    window.location.href =
        "reflection.html";

}

/*====================================
GET CURRENT SCRIPTURE
====================================*/

function getCurrentScripture() {

    return currentScripture;

}

/*====================================
INITIALIZE
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    loadDailyScripture
);