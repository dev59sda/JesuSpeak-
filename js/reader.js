async function loadChapter() {

    try {

        const params = new URLSearchParams(window.location.search);

        const book = (params.get("book") || "matthew").toLowerCase();

        const chapterNumber = parseInt(params.get("chapter") || "1");

        const response = await fetch(
            "assets/data/source/" + book + ".json"
        );

        if (!response.ok) {
            throw new Error("Cannot load " + book + ".json");
        }

        const bible = await response.json();

        // Get the requested chapter
        const chapter = bible.chapters[String(chapterNumber)];

        if (!chapter) {
            throw new Error("Chapter " + chapterNumber + " not found.");
        }

        // Save reading position
        localStorage.setItem("lastBook", book);
        localStorage.setItem("lastChapter", chapterNumber);

        // Header
        document.getElementById("bookTitle").textContent =
            bible.book;

        document.getElementById("chapterTitle").textContent =
            "Chapter " + chapterNumber;

        document.getElementById("chapterHeading").textContent =
            chapter.title;

        // Display verses
        let html = "";

        chapter.verses.forEach(function (verse) {

            html += `
                <p class="verse">
                    <span class="verse-number">${verse.verse}</span>
                    ${verse.text}
                </p>
            `;

        });

        document.getElementById("chapterContent").innerHTML = html;

        // Total chapters
        const totalChapters = {
            matthew: 28,
            mark: 16,
            luke: 24,
            john: 21
        };

        const maxChapter = totalChapters[book];

        // Previous button
        const prevBtn = document.getElementById("prevBtn");

        if (chapterNumber > 1) {

            prevBtn.disabled = false;

            prevBtn.onclick = function () {

                window.location.href =
                    "chapter.html?book=" +
                    book +
                    "&chapter=" +
                    (chapterNumber - 1);

            };

        } else {

            prevBtn.disabled = true;

        }

        // Next button
        const nextBtn = document.getElementById("nextBtn");

        if (chapterNumber < maxChapter) {

            nextBtn.disabled = false;

            nextBtn.onclick = function () {

                window.location.href =
                    "chapter.html?book=" +
                    book +
                    "&chapter=" +
                    (chapterNumber + 1);

            };

        } else {

            nextBtn.disabled = true;

        }

    } catch (error) {

        console.error(error);

        document.getElementById("chapterHeading").textContent = "Error";

        document.getElementById("chapterContent").innerHTML =
            "<p>" + error.message + "</p>";

    }

}

loadChapter();