/====================================
JESUSPEAK SCRIPTURE ENGINE V3.5 FINAL
1 ID FOR QUOTE + REFLECTION + DIGEST
====================================/

let currentScripture = null;

function loadDailyScripture() {
    if (typeof jesusQuotes === "undefined") return;

    const today = new Date().toDateString();
    const savedDay = localStorage.getItem("dailyDay");
    const savedQuote = localStorage.getItem("dailyQuote");

    if (savedDay === today && savedQuote) {
        currentScripture = JSON.parse(savedQuote);
    } else {
        const index = Math.floor(Date.now() / 86400000) % jesusQuotes.length;
        currentScripture = jesusQuotes[index];
        localStorage.setItem("dailyDay", today);
        localStorage.setItem("dailyQuote", JSON.stringify(currentScripture));
    }
    displayDailyScripture();
}

function displayDailyScripture() {
    if (!currentScripture) return;
    document.querySelector(".quote-text").textContent = currentScripture.text;
    document.querySelector(".quote-reference").textContent =
        `— ${currentScripture.reference.book} ${currentScripture.reference.chapter}:${currentScripture.reference.verses.join(", ")}`;
}

function openReflection() {
    window.location.href = "reflection.html";
}

function openTodaysDigest() {
    if (!currentScripture) return;
    const matchingDigest = jesusDigests.find(d => d.id === currentScripture.id);
    if (matchingDigest) {
        localStorage.setItem("currentDigest", JSON.stringify(matchingDigest));
        window.location.href = "digest.html";
    } else {
        alert("Full digest for this verse is coming soon 🙏");
    }
}

document.addEventListener("DOMContentLoaded", loadDailyScripture);