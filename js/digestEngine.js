/*====================================
 JESUSPEAK DIGEST ENGINE V3.0
 Today's Digest
 -------------------------------------
 SOURCE:
 ScriptureEngine → dailyQuote
 DigestEngine    → jesusDigests

 IMPORTANT:
 - Digest stays synchronized with Today's Saying
 - Digest data comes ONLY from jesusDigests
 - Matching is by Book + Chapter + Verse
 - No independent daily index
 - No digest localStorage
====================================*/

let currentDigest = null;


/*====================================
 GET TODAY'S SCRIPTURE
====================================*/

function getTodayDailyScripture() {

    try {

        // FAVORITE FIRST - if user tapped a Favorite, use that one, do NOT touch dailyQuote
        const favQuote = localStorage.getItem("js_favoriteDigest");
        if (favQuote) {
            const fav = JSON.parse(favQuote);
            if (fav && fav.reference) return fav;
        }

        const savedQuote =
            localStorage.getItem("dailyQuote");

        if (savedQuote) {

            const quote =
                JSON.parse(savedQuote);

            if (
                quote &&
                quote.reference
            ) {
                return quote;
            }
        }

    } catch (error) {

        console.error(
            "Could not read dailyQuote:",
            error
        );

    }


    return null;
}


/*====================================
 NORMALIZE BOOK NAME
====================================*/

function normalizeDigestBook(book) {

    if (!book) {
        return "";
    }

    return String(book)
        .trim()
        .toLowerCase();

}


/*====================================
 GET SCRIPTURE REFERENCE
====================================*/

function getScriptureReference(scripture) {

    if (
        !scripture ||
        !scripture.reference
    ) {
        return null;
    }

    const reference =
        scripture.reference;


    return {

        book:
            normalizeDigestBook(
                reference.book
            ),

        chapter:
            Number(reference.chapter),

        verse:
            Array.isArray(reference.verses)
                ? Number(reference.verses[0])
                : Number(reference.verse)

    };

}


/*====================================
 FIND MATCHING DIGEST
 -------------------------------------
 Book + Chapter + Verse
====================================*/

function findDigestForScripture(scripture) {

    if (
        typeof jesusDigests === "undefined" ||
        !Array.isArray(jesusDigests) ||
        jesusDigests.length === 0
    ) {

        console.error(
            "jesusDigests is not loaded."
        );

        return null;
    }


    const reference =
        getScriptureReference(
            scripture
        );


    if (!reference) {

        console.error(
            "Today's Scripture reference unavailable."
        );

        return null;
    }


    const match =
        jesusDigests.find(
            function (digest) {

                return (

                    normalizeDigestBook(
                        digest.book
                    )
                    === reference.book

                    && Number(digest.chapter)
                    === reference.chapter

                    && Number(digest.verse)
                    === reference.verse

                );

            }
        );


    return match || null;
}


/*====================================
 LOAD TODAY'S DIGEST
====================================*/

function loadTodayDigest() {

    const scripture =
        getTodayDailyScripture();


    if (!scripture) {

        console.error(
            "Today's Scripture could not be found."
        );

        currentDigest = null;

        showDigestError(
            "Today's Scripture is not available."
        );

        return null;
    }


    const digest =
        findDigestForScripture(
            scripture
        );


    if (!digest) {

        console.warn(
            "No Digest found for today's Scripture:",
            scripture.reference
        );

        currentDigest = null;

        showDigestError(
            "Today's Digest is not available for today's Scripture."
        );

        return null;
    }


    currentDigest = digest;


    displayDigest(
        currentDigest
    );


    return currentDigest;
}


/*====================================
 DISPLAY DIGEST
====================================*/

function displayDigest(digest) {

    if (!digest) {
        return;
    }


    /*--------------------------------
      THESE IDs MATCH digest.html
    --------------------------------*/

    const referenceElement =
        document.getElementById(
            "verseLocation"
        );

    const quoteElement =
        document.getElementById(
            "verseQuote"
        );

    const expositionElement =
        document.getElementById(
            "exposition"
        );

    const liveItTodayElement =
        document.getElementById(
            "livePoints"
        );


    /*--------------------------------
      SCRIPTURE REFERENCE
    --------------------------------*/

    if (referenceElement) {

        referenceElement.textContent =
            digest.reference || "Scripture";
    }


    /*--------------------------------
      SCRIPTURE QUOTE
    --------------------------------*/

    if (quoteElement) {

        quoteElement.textContent =
            digest.quote ||
            "Scripture unavailable.";
    }


    /*--------------------------------
      EXPOSITION
    --------------------------------*/

    if (expositionElement) {

        expositionElement.innerHTML = "";


        if (
            Array.isArray(
                digest.exposition
            )
        ) {

            digest.exposition.forEach(
                function (paragraph) {

                    const p =
                        document.createElement("p");

                    p.textContent =
                        paragraph;

                    expositionElement.appendChild(
                        p
                    );

                }
            );

        }

    }


    /*--------------------------------
      LIVE IT TODAY
    --------------------------------*/

    if (liveItTodayElement) {

        liveItTodayElement.innerHTML = "";


        if (
            Array.isArray(
                digest.liveItToday
            )
        ) {

            digest.liveItToday.forEach(
                function (item) {

                    const div =
                        document.createElement("div");

                    div.className =
                        "live-point";

                    div.textContent =
                        item;

                    liveItTodayElement.appendChild(
                        div
                    );

                }
            );

        }

    }

}


/*====================================
 SHOW ERROR
====================================*/

function showDigestError(message) {

    const referenceElement =
        document.getElementById(
            "verseLocation"
        );

    const quoteElement =
        document.getElementById(
            "verseQuote"
        );

    if (referenceElement) {

        referenceElement.textContent =
            "Today's Digest";

    }

    if (quoteElement) {

        quoteElement.textContent =
            message;

    }

}


/*====================================
 OPEN TODAY'S DIGEST
====================================*/

function openTodayDigest() {

    return loadTodayDigest();

}


/*====================================
 CLOSE TODAY'S DIGEST
====================================*/

function closeTodayDigest() {

    const overlay =
        document.getElementById(
            "digestOverlay"
        )
        ||
        document.getElementById(
            "digestModal"
        );

    if (overlay) {

        overlay.classList.remove(
            "active"
        );

        overlay.style.display =
            "none";

    }

}


/*====================================
 GET CURRENT DIGEST
====================================*/

function getCurrentDigest() {

    return currentDigest;

}


/*====================================
 AUTO LOAD DIGEST PAGE
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /*
         * digest.html is the actual
         * Today's Digest page.
         *
         * Load the synchronized digest
         * immediately when this page opens.
         */

        if (
            document.getElementById(
                "verseLocation"
            )
            ||
            document.getElementById(
                "verseQuote"
            )
        ) {

            loadTodayDigest();

        }

    }
);