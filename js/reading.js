/* ==========================================
   JESUSPEAK READING HUB ENGINE v2.1
   Reading Navigation + Digest Reading Tools
========================================== */


/* ==========================================
   READING HUB
========================================== */

const readingSections = {

    gospel: "reader.html",

    digest: "digest.html",

    books: "books.html",

    devotionals: "devotionals.html",

    boldmission: "articles.html",

    future: "future.html"

};



/* ==========================================
   OPEN READING CONTENT
========================================== */

function openReading(section) {

    const page =
        readingSections[section];

    if (page) {

        window.location.href = page;

    } else {

        console.error(
            "Reading section not available:",
            section
        );

    }

}



/* ==========================================
   GOSPEL READER
========================================== */

function openGospel(book, chapter = 1) {

    window.location.href =
        `chapter.html?book=${encodeURIComponent(book)}&chapter=${chapter}`;

}



/* ==========================================
   TODAY'S DIGEST
========================================== */

function openDigest() {

    window.location.href =
        "digest.html";

}



/* ==========================================
   CHRISTIAN BOOKS
========================================== */

function openBooks() {

    window.location.href =
        "books.html";

}



/* ==========================================
   DEVOTIONALS
========================================== */

function openDevotionals() {

    window.location.href =
        "devotionals.html";

}



/* ==========================================
   BOLDMISSION ARTICLES
========================================== */

function openBoldMission() {

    window.location.href =
        "articles.html";

}



/* ==========================================
   FUTURE ARTICLES
========================================== */

function openFutureArticles() {

    window.location.href =
        "future.html";

}



/* ==========================================
   DIGEST FONT SIZE
========================================== */

let digestFontSize =
    parseInt(
        localStorage.getItem("digestFontSize")
    ) || 18;



function applyDigestFontSize() {

    const content =
        document.getElementById("readingContainer");

    if (!content) {
        return;
    }

    content.style.fontSize =
        digestFontSize + "px";

}



function decreaseFont() {

    digestFontSize =
        Math.max(
            14,
            digestFontSize - 1
        );

    localStorage.setItem(
        "digestFontSize",
        digestFontSize
    );

    applyDigestFontSize();

}



function resetFont() {

    digestFontSize = 18;

    localStorage.setItem(
        "digestFontSize",
        digestFontSize
    );

    applyDigestFontSize();

}



function increaseFont() {

    digestFontSize =
        Math.min(
            30,
            digestFontSize + 1
        );

    localStorage.setItem(
        "digestFontSize",
        digestFontSize
    );

    applyDigestFontSize();

}



/* ==========================================
   FOCUS MODE
========================================== */

let digestFocusMode = false;



function toggleFocusMode() {

    const container =
        document.getElementById(
            "readingContainer"
        );

    const focusButton =
        document.getElementById(
            "focusBtn"
        );

    if (!container) {
        return;
    }


    digestFocusMode =
        !digestFocusMode;


    container.classList.toggle(
        "focus-mode",
        digestFocusMode
    );


    if (focusButton) {

        focusButton.textContent =
            digestFocusMode
                ? "✕ Exit Focus"
                : "⛶ Focus";

    }

}



/* ==========================================
   OPEN TODAY'S DIGEST FULL CHAPTER
   ==========================================
   Uses the SAME book and chapter as
   Today's Digest.

   Example:

   John 14:6
   ↓
   reader.html?book=john&chapter=14

   Matthew 11:28
   ↓
   reader.html?book=matthew&chapter=11

   Luke 18:27
   ↓
   reader.html?book=luke&chapter=18
========================================== */

function openDigestChapter() {

    if (
        typeof getCurrentDigest !==
        "function"
    ) {

        console.error(
            "Digest Engine is not available."
        );

        return;

    }


    const digest =
        getCurrentDigest();


    if (!digest) {

        console.error(
            "No current Digest available."
        );

        return;

    }


    if (
        !digest.book ||
        !digest.chapter
    ) {

        console.error(
            "Digest does not contain book/chapter information."
        );

        return;

    }


    const book =
        String(digest.book)
            .trim()
            .toLowerCase();


    const chapter =
        Number(digest.chapter);


    if (!book || !chapter) {

        console.error(
            "Invalid Digest book or chapter."
        );

        return;

    }


    /*
     * Save the exact destination as a backup.
     * This also allows the Reader to recover
     * the requested chapter if necessary.
     */

    localStorage.setItem(
        "digestReaderBook",
        book
    );

    localStorage.setItem(
        "digestReaderChapter",
        chapter
    );


    /*
     * OPEN THE EXACT GOSPEL + CHAPTER
     */

    window.location.href =
        `chapter.html?book=${encodeURIComponent(
            book
        )}&chapter=${chapter}`;

}



/* ==========================================
   CONNECT READ FULL CHAPTER BUTTON
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /*
         * Restore Digest font size
         */

        applyDigestFontSize();


        /*
         * Connect the button automatically
         */

        const readChapterButton =
            document.getElementById(
                "readChapterBtn"
            );


        if (readChapterButton) {

            readChapterButton.onclick =
                openDigestChapter;

        }

    }
);