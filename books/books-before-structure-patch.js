/* =========================================================
   JESUSPEAK BOOK READER ENGINE
   BE JESUS
   Version 2.0

   MASTER SOURCE:
   books/be-Jesus/book.txt

   The manuscript is NOT stored in this JavaScript file.
   ========================================================= */

const BOOK_ID = "be-jesus";

const BOOK_SOURCE = "be-Jesus/book.txt";

const STORAGE_PAGE = BOOK_ID + "_currentPage";
const STORAGE_FONT = BOOK_ID + "_fontSize";

const DEFAULT_FONT_SIZE = 18;
const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 30;

let manuscript = "";
let bookSections = [];
let pages = [];

let currentPage = 0;
let fontSize = DEFAULT_FONT_SIZE;

/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const bookPage = document.getElementById("bookPage");

const previousButton =
  document.getElementById("previousPage");

const nextButton =
  document.getElementById("nextPage");

const pageNumber =
  document.getElementById("pageNumber");

const pageText =
  document.getElementById("pageText");

const progressText =
  document.getElementById("progressText");

const progressBar =
  document.getElementById("progressBar");

const decreaseFont =
  document.getElementById("decreaseFont");

const increaseFont =
  document.getElementById("increaseFont");

const fontSizeDisplay =
  document.getElementById("fontSizeDisplay");

const continueBox =
  document.getElementById("continueBox");

const continueText =
  document.getElementById("continueText");

const continueReading =
  document.getElementById("continueReading");

const startBeginning =
  document.getElementById("startBeginning");

const resetReading =
  document.getElementById("resetReading");

const tocButton =
  document.getElementById("tocButton");

const tocPanel =
  document.getElementById("tocPanel");

const tocList =
  document.getElementById("tocList");

/* =========================================================
   READING MODE
   Cover/title are shown only on the opening screen.
   ========================================================= */

const bookCoverSection =
  document.querySelector(".book-cover-section");

const bookTitleSection =
  document.querySelector(".book-title-section");

function enterReadingMode() {

  document.body.classList.add("reading-mode");

  if (bookCoverSection) {
    bookCoverSection.classList.add("reading-hidden");
  }

  if (bookTitleSection) {
    bookTitleSection.classList.add("reading-hidden");
  }

  if (continueBox) {
    continueBox.classList.add("reading-hidden");
  }

  if (tocPanel) {
    tocPanel.classList.add("hidden");
  }

  /*
     Put the reader itself at the top of the
     visible reading area, not the top of the
     whole document.
  */

  if (bookPage) {
    const top =
      bookPage.getBoundingClientRect().top +
      window.pageYOffset -
      12;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth"
    });
  }
}

/* =========================================================
   CLEAN TEXT
   ========================================================= */

function cleanText(text) {

  if (!text) {
    return "";
  }

  return text
    .replace(/\uFEFF/g, "")
    .replace(/\u200E/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");
}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(text) {

  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


/* =========================================================
   CHAPTER DETECTION
   ========================================================= */

function isChapterHeading(line) {

  return /^chapter\s+(one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s*$/i
    .test(line.trim());
}


/* =========================================================
   PARSE MANUSCRIPT
   ========================================================= */

function parseManuscript(text) {

  const lines = cleanText(text)
    .split("\n")
    .map(line => line.trim());

  const sections = [];

  let currentChapter = null;
  let currentBlocks = [];

  function saveChapter() {

    if (!currentChapter) {
      return;
    }

    sections.push({
      title: currentChapter.title,
      chapterNumber: currentChapter.number,
      blocks: currentBlocks
    });
  }

  let i = 0;

  while (i < lines.length) {

    const line = lines[i];

    if (!line) {
      i++;
      continue;
    }

    /* -----------------------------------------------------
       BOOK TITLE
       ----------------------------------------------------- */

    if (
      line.toUpperCase() === "BE JESUS" &&
      !currentChapter
    ) {
      i++;
      continue;
    }

    /* -----------------------------------------------------
       CHAPTER START
       ----------------------------------------------------- */

    if (isChapterHeading(line)) {

      saveChapter();

      const chapterMatch =
        line.match(/chapter\s+(one|two|three|four|five|six|seven|eight|nine|ten|\d+)/i);

      currentChapter = {
        title: line,
        number: chapterMatch
          ? chapterMatch[1]
          : ""
      };

      currentBlocks = [];

      i++;
      continue;
    }

    /* -----------------------------------------------------
       IGNORE CONTENT BEFORE FIRST CHAPTER
       ----------------------------------------------------- */

    if (!currentChapter) {
      i++;
      continue;
    }

    /* -----------------------------------------------------
       COLLECT PARAGRAPHS
       ----------------------------------------------------- */

    let paragraph = [line];

    i++;

    while (
      i < lines.length &&
      lines[i] !== "" &&
      !isChapterHeading(lines[i])
    ) {

      paragraph.push(lines[i]);

      i++;
    }

    const textBlock = paragraph.join(" ").trim();

    if (textBlock) {

      currentBlocks.push({
        type: detectBlockType(textBlock),
        text: textBlock
      });
    }
  }

  saveChapter();

  return sections;
}


/* =========================================================
   DETECT BLOCK TYPE
   ========================================================= */

function detectBlockType(text) {

  const trimmed = text.trim();

  /* Chapter Two main title */

  if (
    trimmed ===
    "THE PRIEST, THE PROPHET, THE KING, AND THE TEMPLE"
  ) {
    return "chapter-title";
  }

  /* Chapter Two subtitle */

  if (
    trimmed ===
    "The Wisdom of God Revealed in Jesus"
  ) {
    return "subtitle";
  }

  /* Internal section headings */

  const headings = [
    "The Priest",
    "The Prophet",
    "The King",
    "The Temple",
    "The Threefold Revelation of Christ",
    "Capstone of the Chapter"
  ];

  if (headings.includes(trimmed)) {
    return "heading";
  }

  /* Quotation */

  if (
    trimmed.startsWith("“") ||
    trimmed.startsWith("\"") ||
    trimmed.startsWith(">")
  ) {
    return "quote";
  }

  return "paragraph";
}


/* =========================================================
   CONVERT BLOCK TO HTML
   ========================================================= */

function blockToHTML(block) {

  const safeText =
    escapeHTML(block.text);

  switch (block.type) {

    case "chapter-title":

      return `
        <h2 class="chapter-main-title">
          ${safeText}
        </h2>
      `;

    case "subtitle":

      return `
        <h3 class="chapter-subtitle">
          ${safeText}
        </h3>
      `;

    case "heading":

      return `
        <h3 class="section-heading">
          ${safeText}
        </h3>
      `;

    case "quote":

      return `
        <blockquote class="book-quote">
          ${safeText}
        </blockquote>
      `;

    default:

      return `
        <p>${safeText}</p>
      `;
  }
}


/* =========================================================
   CREATE DOCUMENT BLOCKS
   ========================================================= */

function createBookBlocks() {

  const blocks = [];

  bookSections.forEach(section => {

    blocks.push({
      type: "chapter",
      title: section.title,
      html: `
        <h2 class="chapter-title">
          ${escapeHTML(section.title)}
        </h2>
      `
    });

    section.blocks.forEach(block => {

      blocks.push({
        type: block.type,
        title: section.title,
        html: blockToHTML(block)
      });

    });

  });

  return blocks;
}


/* =========================================================
   PAGINATION ENGINE
   ========================================================= */

function createPages() {

  pages = [];

  const blocks =
    createBookBlocks();

  if (!blocks.length) {

    pages.push({
      title: "Be JESUS",
      content:
        "<p>No book content found.</p>"
    });

    return;
  }

  /*
     Create a hidden measuring page.
     It uses the same class as the visible reader page.
  */

  const measure =
    document.createElement("article");

  measure.className = "book-page";
  measure.style.position = "absolute";
  measure.style.visibility = "hidden";
  measure.style.left = "-99999px";
  measure.style.top = "0";
  measure.style.width =
    bookPage.clientWidth + "px";
  measure.style.fontSize =
    fontSize + "px";

  document.body.appendChild(measure);

  let pageHTML = "";
  let pageTitle = "";

  const availableHeight =
    bookPage.clientHeight ||
    window.innerHeight * 0.65;

  blocks.forEach(block => {

    if (!pageTitle) {
      pageTitle = block.title;
    }

    const testHTML =
      pageHTML + block.html;

    measure.innerHTML = testHTML;

    if (
      measure.scrollHeight > availableHeight &&
      pageHTML
    ) {

      pages.push({
        title: pageTitle,
        content: pageHTML
      });

      pageHTML = block.html;
      pageTitle = block.title;

      measure.innerHTML =
        pageHTML;

    } else {

      pageHTML = testHTML;
    }

  });

  if (pageHTML) {

    pages.push({
      title: pageTitle,
      content: pageHTML
    });
  }

  document.body.removeChild(measure);

  if (!pages.length) {

    pages.push({
      title: "Be JESUS",
      content:
        "<p>No readable pages found.</p>"
    });
  }
}


/* =========================================================
   DISPLAY PAGE
   ========================================================= */

function displayPage() {

  if (!pages.length) {
    return;
  }

  if (currentPage < 0) {
    currentPage = 0;
  }

  if (currentPage >= pages.length) {
    currentPage =
      pages.length - 1;
  }

  const page =
    pages[currentPage];

  bookPage.innerHTML =
    page.content;

  bookPage.style.fontSize =
    fontSize + "px";

  const displayNumber =
    currentPage + 1;

  pageNumber.textContent =
    displayNumber +
    " / " +
    pages.length;

  pageText.textContent =
    "Page " +
    displayNumber +
    " of " +
    pages.length;

  const progress =
    Math.round(
      ((currentPage + 1) /
        pages.length) *
      100
    );

  progressText.textContent =
    progress + "% read";

  progressBar.style.width =
    progress + "%";

  previousButton.disabled =
    currentPage === 0;

  nextButton.disabled =
    currentPage === pages.length - 1;

  saveReadingPosition();

  updateContinueBox();
}


/* =========================================================
   NEXT PAGE
   ========================================================= */

function nextPage() {

  if (
    currentPage <
    pages.length - 1
  ) {

    currentPage++;

    enterReadingMode();

    displayPage();

    scrollToPage();
  }
}


/* =========================================================
   PREVIOUS PAGE
   ========================================================= */

function previousPageAction() {

  if (currentPage > 0) {

    currentPage--;

    enterReadingMode();

    displayPage();

    scrollToPage();
  }
}


/* =========================================================
   SCROLL TO TOP
   ========================================================= */

function scrollToPage() {

  if (!bookPage) {
    return;
  }

  const top =
    bookPage.getBoundingClientRect().top +
    window.pageYOffset -
    12;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth"
  });
}


/* =========================================================
   SAVE READING POSITION
   ========================================================= */

function saveReadingPosition() {

  localStorage.setItem(
    STORAGE_PAGE,
    currentPage
  );
}


/* =========================================================
   GET SAVED PAGE
   ========================================================= */

function getSavedPage() {

  const saved =
    localStorage.getItem(
      STORAGE_PAGE
    );

  if (saved === null) {
    return 0;
  }

  const number =
    parseInt(saved, 10);

  if (
    Number.isNaN(number) ||
    number < 0 ||
    number >= pages.length
  ) {

    return 0;
  }

  return number;
}


/* =========================================================
   CONTINUE READING
   ========================================================= */

function updateContinueBox() {

  const saved =
    localStorage.getItem(
      STORAGE_PAGE
    );

  if (
    saved !== null &&
    Number(saved) > 0
  ) {

    const savedPage =
      Number(saved) + 1;

    continueText.textContent =
      "You stopped at page " +
      savedPage +
      " of " +
      pages.length +
      ".";

    continueBox.classList.remove(
      "hidden"
    );

  } else {

    continueBox.classList.add(
      "hidden"
    );
  }
}


/* =========================================================
   CONTINUE BUTTON
   ========================================================= */

continueReading.addEventListener(
  "click",
  function () {

    currentPage =
      getSavedPage();

    enterReadingMode();

    displayPage();

    scrollToPage();

    continueBox.classList.add(
      "hidden"
    );
  }
);


/* =========================================================
   START FROM BEGINNING
   ========================================================= */

startBeginning.addEventListener(
  "click",
  function () {

    currentPage = 0;

    localStorage.setItem(
      STORAGE_PAGE,
      0
    );

    enterReadingMode();

    displayPage();

    scrollToPage();

    continueBox.classList.add(
      "hidden"
    );
  }
);


/* =========================================================
   PAGE BUTTONS
   ========================================================= */

nextButton.addEventListener(
  "click",
  nextPage
);

previousButton.addEventListener(
  "click",
  previousPageAction
);


/* =========================================================
   KEYBOARD NAVIGATION
   ========================================================= */

document.addEventListener(
  "keydown",
  function (event) {

    if (
      event.key ===
      "ArrowRight"
    ) {

      nextPage();
    }

    if (
      event.key ===
      "ArrowLeft"
    ) {

      previousPageAction();
    }
  }
);


/* =========================================================
   LOAD FONT SIZE
   ========================================================= */

function loadFontSize() {

  const saved =
    localStorage.getItem(
      STORAGE_FONT
    );

  if (saved !== null) {

    const number =
      parseInt(saved, 10);

    if (
      !Number.isNaN(number) &&
      number >= MIN_FONT_SIZE &&
      number <= MAX_FONT_SIZE
    ) {

      fontSize = number;
    }
  }
}


/* =========================================================
   UPDATE FONT SIZE
   ========================================================= */

function updateFontSize() {

  bookPage.style.fontSize =
    fontSize + "px";

  fontSizeDisplay.textContent =
    fontSize + "px";

  localStorage.setItem(
    STORAGE_FONT,
    fontSize
  );
}


/* =========================================================
   INCREASE FONT
   ========================================================= */

increaseFont.addEventListener(
  "click",
  function () {

    if (
      fontSize <
      MAX_FONT_SIZE
    ) {

      fontSize++;

      rebuildPages();
    }
  }
);


/* =========================================================
   DECREASE FONT
   ========================================================= */

decreaseFont.addEventListener(
  "click",
  function () {

    if (
      fontSize >
      MIN_FONT_SIZE
    ) {

      fontSize--;

      rebuildPages();
    }
  }
);


/* =========================================================
   REBUILD PAGES
   ========================================================= */

function rebuildPages() {

  /*
     Preserve approximately the same
     reading position when pagination
     changes because of font size.
  */

  const oldProgress =
    pages.length
      ? currentPage /
        pages.length
      : 0;

  createPages();

  currentPage =
    Math.floor(
      oldProgress *
      pages.length
    );

  if (
    currentPage >=
    pages.length
  ) {

    currentPage =
      pages.length - 1;
  }

  updateFontSize();

  displayPage();

  createTableOfContents();
}


/* =========================================================
   TABLE OF CONTENTS
   ========================================================= */

function createTableOfContents() {

  tocList.innerHTML = "";

  const chapterPages = {};

  pages.forEach(
    (page, index) => {

      if (
        !chapterPages[
          page.title
        ]
      ) {

        chapterPages[
          page.title
        ] = index;
      }
    }
  );

  Object.keys(
    chapterPages
  ).forEach(
    title => {

      const button =
        document.createElement(
          "button"
        );

      button.className =
        "toc-item";

      button.textContent =
        title +
        " — Page " +
        (
          chapterPages[title] +
          1
        );

      button.addEventListener(
        "click",
        function () {

          currentPage =
            chapterPages[
              title
            ];

          enterReadingMode();

          displayPage();

          tocPanel.classList.add(
            "hidden"
          );

          scrollToPage();
        }
      );

      tocList.appendChild(
        button
      );
    }
  );
}


/* =========================================================
   TOC BUTTON
   ========================================================= */

tocButton.addEventListener(
  "click",
  function () {

    tocPanel.classList.toggle(
      "hidden"
    );
  }
);


/* =========================================================
   RESET BOOK
   ========================================================= */

resetReading.addEventListener(
  "click",
  function () {

    const answer =
      confirm(
        "Start this book again from page 1?"
      );

    if (!answer) {
      return;
    }

    currentPage = 0;

    localStorage.setItem(
      STORAGE_PAGE,
      0
    );

    enterReadingMode();

    displayPage();

    scrollToPage();
  }
);


/* =========================================================
   LOAD MASTER MANUSCRIPT
   ========================================================= */

async function loadBook() {

  try {

    bookPage.innerHTML =
      "<p>Loading Be JESUS...</p>";

    const response =
      await fetch(
        BOOK_SOURCE,
        {
          cache: "no-store"
        }
      );

    if (!response.ok) {

      throw new Error(
        "Unable to load book.txt"
      );
    }

    manuscript =
      await response.text();

    bookSections =
      parseManuscript(
        manuscript
      );

    if (!bookSections.length) {

      throw new Error(
        "No chapters were detected."
      );
    }

    createPages();

    currentPage =
      getSavedPage();

    displayPage();

    updateFontSize();

    createTableOfContents();

  } catch (error) {

    console.error(
      "Be JESUS reader error:",
      error
    );

    bookPage.innerHTML = `
      <div class="reader-error">
        <h2>Unable to Load Book</h2>
        <p>
          The Be JESUS manuscript could
          not be loaded.
        </p>
        <p>
          Please make sure
          <strong>
            be-Jesus/book.txt
          </strong>
          exists.
        </p>
      </div>
    `;
  }
}


/* =========================================================
   RESPONSIVE RE-PAGINATION
   ========================================================= */

let resizeTimer;

window.addEventListener(
  "resize",
  function () {

    clearTimeout(
      resizeTimer
    );

    resizeTimer =
      setTimeout(
        function () {

          if (
            bookSections.length
          ) {

            rebuildPages();
          }

        },
        300
      );
  }
);


/* =========================================================
   INITIALIZE READER
   ========================================================= */

function initializeReader() {

  loadFontSize();

  loadBook();
}


/* =========================================================
   START
   ========================================================= */

initializeReader();