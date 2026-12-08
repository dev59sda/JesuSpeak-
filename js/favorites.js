/*====================================
 JESUSPEAK FAVORITES MODULE V2.0
 -------------------------------------
 ONE CENTRAL FAVORITES SYSTEM

 Storage:
 localStorage["favorites"]

 Display:
 #favoritesList

 Identity:
 Scripture ID
====================================*/


/*====================================
 GET FAVORITES
====================================*/

function getFavorites() {

    return JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

}


function showFavoriteToast(message) {

    let toast =
        document.getElementById(
            "favoriteToast"
        );

    if (!toast) {

        toast =
            document.createElement("div");

        toast.id =
            "favoriteToast";

        toast.style.position = "fixed";
        toast.style.left = "50%";
        toast.style.bottom = "80px";
        toast.style.transform =
            "translateX(-50%)";
        toast.style.background =
            "#222";
        toast.style.color =
            "#fff";
        toast.style.padding =
            "12px 20px";
        toast.style.borderRadius =
            "8px";
        toast.style.fontSize =
            "15px";
        toast.style.zIndex =
            "9999";
        toast.style.boxShadow =
            "0 4px 15px rgba(0,0,0,0.25)";
        toast.style.transition =
            "opacity 0.3s ease";

        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = "1";

    clearTimeout(
        window.favoriteToastTimer
    );

    window.favoriteToastTimer =
        setTimeout(
            function () {
                toast.style.opacity = "0";
            },
            2200
        );
}


/*====================================
 SAVE FAVORITE — DAILY QUOTE ONLY
====================================*/

function saveFavorite() {

    const savedQuote =
        localStorage.getItem("dailyQuote");


    if (!savedQuote) {

        alert(
            "Today's Scripture is not available."
        );

        return;
    }


    let currentScripture;


    try {

        currentScripture =
            JSON.parse(savedQuote);

    } catch (error) {

        console.error(
            "Unable to read today's Scripture.",
            error
        );

        alert(
            "Unable to save today's Scripture."
        );

        return;
    }


    if (
        !currentScripture ||
        !currentScripture.id
    ) {

        alert(
            "Today's Scripture is unavailable."
        );

        return;
    }


    let favorites =
        getFavorites();


    /*--------------------------------
      CHECK BY SCRIPTURE ID
    --------------------------------*/

    const exists =
        favorites.some(
            item =>
                item.id === currentScripture.id
        );


    if (exists) {

        showFavoriteToast(
            "Already in Favorites"
        );

        return;
    }


    /*--------------------------------
      SAVE DAILY QUOTE ONLY
    --------------------------------*/

    favorites.push(
        currentScripture
    );


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    showFavoriteToast(
        "✓ Saved to Favorites"
    );


    viewFavorites();

}


/*====================================
 MAKE SAVE FUNCTION AVAILABLE TO HTML
====================================*/

window.saveFavorite =
    saveFavorite;


/*====================================
 VIEW FAVORITES
====================================*/

function viewFavorites() {

    const box =
        document.getElementById(
            "favoritesList"
        );


    if (!box) return;


    const favorites =
        getFavorites();


    if (favorites.length === 0) {

        box.innerHTML = `
            <p>No saved verses yet.</p>
        `;

        return;
    }


    let html = "";


    favorites.forEach(
        (item, index) => {

            const reference =
                item.reference
                    ? formatReference(
                        item.reference
                    )
                    : "Scripture";


            html += `

                <div class="feature-card" onclick="openFavoriteDigest(${index})" style="cursor:pointer" title="Open Digest">

                    <div class="feature-content">

                        <h3>
                            ${reference}
                        </h3>

                        <p>
                            ${item.text || ""}
                        </p>

                    </div>

                    <button
                        onclick="event.stopPropagation(); removeFavorite(${index})">

                        Remove

                    </button>

                </div>

            `;

        }
    );


    box.innerHTML = html;

}


/*====================================
 FORMAT REFERENCE
====================================*/

function formatReference(reference) {

    if (
        typeof reference === "string"
    ) {

        return reference;

    }


    if (
        reference &&
        reference.book &&
        reference.chapter &&
        reference.verses
    ) {

        return `${reference.book} ${reference.chapter}:${reference.verses.join(", ")}`;

    }


    return "Scripture";

}



/*====================================
 OPEN FAVORITE IN DAILY DIGEST - SAME ID
====================================*/

function openFavoriteDigest(index) {
    var favorites = getFavorites();
    var item = favorites[index];
    if (!item || !item.id) {
        alert("This favorite has no Digest.");
        return;
    }
    // DO NOT touch dailyQuote - Today Saying must stay same
    // Save Favorite in its OWN key for Digest page
    localStorage.setItem("js_favoriteDigest", JSON.stringify(item));

    // Clear old digest so Digest page loads fresh from this Favorite ID
    localStorage.removeItem("js_currentDigest");

    window.location.href = "digest.html";
}
window.openFavoriteDigest = openFavoriteDigest;

/*====================================
 REMOVE FAVORITE
====================================*/

function removeFavorite(index) {

    let favorites =
        getFavorites();


    favorites.splice(
        index,
        1
    );


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    viewFavorites();

}


/*====================================
 CLEAR FAVORITES
====================================*/

function clearFavorites() {

    if (
        !confirm(
            "Clear all favorite scriptures?"
        )
    ) {

        return;
    }


    localStorage.removeItem(
        "favorites"
    );


    viewFavorites();

}


/*====================================
 LOAD FAVORITES
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    () => {

        viewFavorites();

    }
);