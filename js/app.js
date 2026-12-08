/*====================================
JESUSPEAK APP.JS
Version 3.6 SYNCHRONIZED
====================================*/

let lastIndex = -1;
let currentQuote = null;


/*====================================
CORE: DISPLAY QUOTE - SYNCHRONIZED
====================================*/

function displayQuote(quote) {

    if (!quote) return;

    currentQuote = quote;


    /*--------------------------------
      SAVE CURRENT QUOTE
    --------------------------------*/

    localStorage.setItem(
        "js_currentQuote",
        JSON.stringify(quote)
    );


    /*--------------------------------
      HOME PAGE
    --------------------------------*/

    const quoteBoxHome =
        document.querySelector(".quote-text");

    if (quoteBoxHome) {

        quoteBoxHome.textContent =
            quote.text || "";

    }


    const refBoxHome =
        document.querySelector(".quote-reference");

    if (
        refBoxHome &&
        quote.reference
    ) {

        refBoxHome.textContent =
            `— ${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;

    }


    /*--------------------------------
      REFLECTION PAGE
    --------------------------------*/

    const quoteBoxRef =
        document.getElementById(
            "reflectionQuote"
        );

    if (quoteBoxRef) {

        quoteBoxRef.textContent =
            quote.text || "";

    }


    const refBoxRef =
        document.getElementById(
            "reflectionReference"
        );

    if (
        refBoxRef &&
        quote.reference
    ) {

        refBoxRef.textContent =
            `${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;

    }


    const meaning =
        document.getElementById(
            "reflectionMeaning"
        );

    if (meaning) {

        meaning.textContent =
            quote.meaning ||
            "Meaning coming soon.";

    }


    const prayer =
        document.getElementById(
            "reflectionPrayer"
        );

    if (prayer) {

        prayer.textContent =
            quote.prayer ||
            "Prayer coming soon.";

    }


    /*--------------------------------
      DIGEST PAGE
    --------------------------------*/

    const loc =
        document.getElementById(
            "verseLocation"
        );

    if (
        loc &&
        quote.reference
    ) {

        loc.textContent =
            `${quote.reference.book} ${quote.reference.chapter}:${quote.reference.verses.join(", ")}`;

    }


    const qt =
        document.getElementById(
            "verseQuote"
        );

    if (qt) {

        qt.textContent =
            quote.text || "";

    }

}


/*====================================
DAILY SCRIPTURE
====================================*/

function loadDailyScripture() {

    const today =
        new Date().toDateString();

    const savedDate =
        localStorage.getItem(
            "dailyDate"
        );

    const savedQuote =
        localStorage.getItem(
            "dailyQuote"
        );


    /*--------------------------------
      USE TODAY'S SAVED SCRIPTURE
    --------------------------------*/

    if (
        savedDate === today &&
        savedQuote
    ) {

        try {

            displayQuote(
                JSON.parse(savedQuote)
            );

            return;

        } catch (error) {

            console.error(
                "Unable to read saved daily Scripture.",
                error
            );

        }

    }


    /*--------------------------------
      SELECT NEW DAILY SCRIPTURE
    --------------------------------*/

    if (
        !Array.isArray(jesusQuotes) ||
        jesusQuotes.length === 0
    ) {

        console.error(
            "Jesus quotes are not available."
        );

        return;

    }


    let random;

    do {

        random =
            Math.floor(
                Math.random() *
                jesusQuotes.length
            );

    } while (
        jesusQuotes.length > 1 &&
        random === lastIndex
    );


    lastIndex = random;


    const quote =
        jesusQuotes[random];


    /*--------------------------------
      ADD ID SO DIGEST/FAVORITES
      CAN IDENTIFY THE EXACT QUOTE
    --------------------------------*/

    quote.id =
        quote.reference.book +
        "-" +
        quote.reference.chapter +
        "-" +
        quote.reference.verses[0];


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
OPEN TODAY'S REFLECTION
====================================*/

function openReflection() {

    if (!currentQuote) {

        const savedQuote =
            localStorage.getItem(
                "dailyQuote"
            );

        if (savedQuote) {

            try {

                currentQuote =
                    JSON.parse(savedQuote);

            } catch (error) {

                console.error(
                    "Unable to restore today's Scripture.",
                    error
                );

            }

        }

    }


    if (!currentQuote) {

        alert(
            "Quote not loaded"
        );

        return;

    }


    window.location.href =
        "reflection.html";

}


/*====================================
OPEN TODAY'S DIGEST
====================================*/

function openTodaysDigest() {
    try { localStorage.removeItem("js_favoriteDigest"); } catch(e) {}

    if (!currentQuote) {

        const savedQuote =
            localStorage.getItem(
                "dailyQuote"
            );

        if (savedQuote) {

            try {

                currentQuote =
                    JSON.parse(savedQuote);

            } catch (error) {

                console.error(
                    "Unable to restore today's Scripture.",
                    error
                );

            }

        }

    }


    if (!currentQuote) {

        alert(
            "Quote not loaded"
        );

        return;

    }


    if (
        typeof jesusDigests ===
        "undefined"
    ) {

        alert(
            "Today's Digest is not available."
        );

        return;

    }


    const matchingDigest =
        jesusDigests.find(
            digest =>
                digest.id ===
                currentQuote.id
        );


    if (matchingDigest) {

        localStorage.setItem(
            "js_currentDigest",
            JSON.stringify(
                matchingDigest
            )
        );

        window.location.href =
            "digest.html";

    } else {

        alert(
            "Digest for this verse is coming soon."
        );

    }

}


/*====================================
LOAD SAVED QUOTE
====================================*/

function loadSavedQuoteOnPage() {

    const saved =
        localStorage.getItem(
            "js_currentQuote"
        );


    if (!saved) return;


    try {

        displayQuote(
            JSON.parse(saved)
        );

    } catch (error) {

        console.error(
            "Unable to load saved quote.",
            error
        );

    }

}


/*====================================
START APP
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    () => {

        /*--------------------------------
          HOME PAGE
        --------------------------------*/

        if (
            document.querySelector(
                ".today-card"
            )
        ) {

            loadDailyScripture();

            return;

        }


        /*--------------------------------
          REFLECTION / DIGEST
        --------------------------------*/

        loadSavedQuoteOnPage();


        if (
            document.getElementById(
                "verseLocation"
            )
        ) {

            loadDigestContent();

        }

    }
);


/*====================================
LOAD TODAY'S DIGEST CONTENT
====================================*/

function loadDigestContent() {

    const savedDigest =
        localStorage.getItem(
            "js_currentDigest"
        );


    if (!savedDigest) return;


    try {

        const digest =
            JSON.parse(
                savedDigest
            );


        /*--------------------------------
          EXPOSITION
        --------------------------------*/

        const exposition =
            document.getElementById(
                "exposition"
            );


        if (
            exposition &&
            Array.isArray(
                digest.exposition
            )
        ) {

            exposition.innerHTML =
                digest.exposition
                    .map(
                        paragraph =>
                            `<p>${paragraph}</p>`
                    )
                    .join("");

        }


        /*--------------------------------
          LIVE IT TODAY
        --------------------------------*/

        const livePoints =
            document.getElementById(
                "livePoints"
            );


        if (
            livePoints &&
            Array.isArray(
                digest.liveItToday
            )
        ) {

            livePoints.innerHTML =
                digest.liveItToday
                    .map(
                        point =>
                            `<p>• ${point}</p>`
                    )
                    .join("");

        }

    } catch (error) {

        console.error(
            "Unable to load Today's Digest.",
            error
        );

    }

}