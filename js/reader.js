async function loadChapter() {

    try {

        const params = new URLSearchParams(window.location.search);

        const book = (params.get("book") || "matthew").toLowerCase();

        const chapterNumber = parseInt(params.get("chapter") || "1");

        const response = await fetch("assets/data/" + book + ".json");

        if (!response.ok) {
            throw new Error("Cannot load: assets/data/" + book + ".json");
        }

        const bible = await response.json();

        const chapter = bible.chapters[chapterNumber];

        if (!chapter) {
            throw new Error("Chapter " + chapterNumber + " not found.");
        }

        // Save current reading position
        localStorage.setItem("lastBook", book);
        localStorage.setItem("lastChapter", chapterNumber);

        document.querySelector(".header-text h2").textContent =
            bible.book;

        document.getElementById("chapterHeader").textContent =
            "Chapter " + chapterNumber;

        document.getElementById("pageTitle").textContent =
            "📖 " + bible.book + " Chapter " + chapterNumber;

        document.getElementById("chapterTitle").textContent =
            chapter.title;

        let html = "";

        chapter.verses.forEach(function (verse) {

            html +=
                "<p><strong>" +
                verse.verse +
                "</strong> " +
                verse.text +
                "</p>";

        });

        document.getElementById("chapterContent").innerHTML = html;

        // ----------------------------
        // Previous / Next Navigation
        // ----------------------------

        const totalChapters = {
            matthew: 28,
            mark: 16,
            luke: 24,
            john: 21
        };

        const maxChapter = totalChapters[book];

        const prevBtn = document.getElementById("prevBtn");
        const nextBtn = document.getElementById("nextBtn");

        prevBtn.disabled = false;
        nextBtn.disabled = false;

        if (chapterNumber > 1) {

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

        if (chapterNumber < maxChapter) {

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

        document.getElementById("chapterTitle").textContent = "Error";

        document.getElementById("chapterContent").innerHTML =
            "<p>" + error.message + "</p>";

        console.error(error);

    }

}

loadChapter();