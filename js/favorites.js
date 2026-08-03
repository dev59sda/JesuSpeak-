/*====================================
JESUSPEAK FAVORITES MODULE
====================================*/

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorite() {

    if (!currentScripture) {
        alert("No scripture selected.");
        return;
    }

    let favorites = getFavorites();

    const exists = favorites.some(item =>
        item.text === currentScripture.text
    );

    if (exists) {
        alert("This scripture is already in Favorites.");
        return;
    }

    favorites.push(currentScripture);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    alert("Scripture saved successfully.");
}

function viewFavorites() {

    const box = document.getElementById("favoritesBox");

    if (!box) return;

    const favorites = getFavorites();

    if (favorites.length === 0) {

        box.style.display = "block";

        box.innerHTML = `
        <div class="feature-card">
            <div class="feature-content">
                <h3>No Favorites Yet</h3>
                <p>Your saved scriptures will appear here.</p>
            </div>
        </div>`;

        return;
    }

    let html = "";

    favorites.forEach((item, index) => {

        html += `
        <div class="feature-card">

            <div class="feature-content">

                <h3>${item.reference || "Scripture"}</h3>

                <p>${item.text}</p>

            </div>

            <button onclick="removeFavorite(${index})">
                Remove
            </button>

        </div>`;

    });

    box.innerHTML = html;
    box.style.display = "block";
}

function removeFavorite(index) {

    let favorites = getFavorites();

    favorites.splice(index, 1);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    viewFavorites();
}

function clearFavorites() {

    if (!confirm("Clear all favorite scriptures?"))
        return;

    localStorage.removeItem("favorites");

    viewFavorites();
}