async function loadChapter() {

    const response = await fetch("assets/data/matthew.json");

    const bible = await response.json();

    const chapter = bible.chapters["2"];

    document.getElementById("chapterTitle").textContent =
        chapter.title;

    let html = "";

    chapter.verses.forEach((verse) => {
        html += `
            <p>
                <strong>${verse.verse}</strong>
                ${verse.text}
            </p>
        `;
    });

    document.getElementById("chapterContent").innerHTML = html;
}

loadChapter();