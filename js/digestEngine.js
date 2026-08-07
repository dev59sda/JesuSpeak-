/*====================================
 JESUSPEAK DIGEST ENGINE V1.1
 Today's Digest
====================================*/

let currentDigest = null;
let focusMode = false;
/*====================================
 LOAD TODAY'S DIGEST
====================================*/

function loadTodayDigest(){

    if(
        typeof jesusDigests === "undefined" ||
        jesusDigests.length === 0
    ){

        console.error("jesusDigests not loaded.");
        return;

    }

    const today = new Date().toDateString();

    const savedDay =
        localStorage.getItem("digestDay");

    const savedDigest =
        localStorage.getItem("currentDigest");

    if(savedDay === today && savedDigest){

        currentDigest =
            JSON.parse(savedDigest);

    }
    else{

        const index =
            Math.floor(Date.now() / 86400000)
            % jesusDigests.length;

        currentDigest =
            jesusDigests[index];

        localStorage.setItem(
            "digestDay",
            today
        );

        localStorage.setItem(
            "currentDigest",
            JSON.stringify(currentDigest)
        );

    }

    displayDigest();

}

/*====================================
 DISPLAY DIGEST
====================================*/

function displayDigest(){

    if(!currentDigest) return;

    const verseLocation =
        document.getElementById("verseLocation");

    const verseQuote =
        document.getElementById("verseQuote");

    const exposition =
        document.getElementById("exposition");

    const livePoints =
        document.getElementById("livePoints");

    if(verseLocation){

        verseLocation.textContent =
            currentDigest.reference;

    }

    if(verseQuote){

        verseQuote.textContent =
            `"${currentDigest.quote}"`;

    }

    if(exposition){

        exposition.innerHTML =
            currentDigest.exposition
            .map(item => `<p>${item}</p>`)
            .join("");

    }

    if(livePoints){

        livePoints.innerHTML =
            currentDigest.liveItToday
            .map(item => `<p>• ${item}</p>`)
            .join("");

    }

    const readButton =
        document.getElementById(
            "readChapterBtn"
        );

    if(readButton){

        readButton.onclick = function(){

            window.location.href =
            `chapter.html?book=${currentDigest.book}&chapter=${currentDigest.chapter}`;

        };

    }

}

/*====================================
 SHARE DIGEST
====================================*/

function shareDigest(){

    if(!currentDigest) return;

    const text =
`"${currentDigest.quote}"

${currentDigest.reference}

From JesuSpeak`;

    if(navigator.share){

        navigator.share({

            title:"Today's Digest",

            text:text

        });

    }
    else if(navigator.clipboard){

        navigator.clipboard.writeText(text);

        alert(
            "Digest copied to clipboard."
        );

    }

}

/*====================================
 SAVE DIGEST
====================================*/

function saveDigest(){

    if(!currentDigest) return;

   const  favorites =
        JSON.parse(
            localStorage.getItem(
                "digestFavorites"
            )
        ) || [];

    const exists =
        favorites.some(
            item =>
            item.id === currentDigest.id
        );

    if(!exists){

        favorites.push(currentDigest);

        localStorage.setItem(
            "digestFavorites",
            JSON.stringify(favorites)
        );

        alert(
            "Digest saved to Favorites."
        );

    }
    else{

        alert(
            "Digest already saved."
        );

    }

}

/*====================================
 ADD NOTE
====================================*/

function addNote(){

    if(!currentDigest) return;

    const note =
        prompt(
            "Write your reflection:"
        );

    if(note){

        localStorage.setItem(

            "digestNote-" + currentDigest.id,

            note

        );

        alert(
            "Reflection saved."
        );

    }

}
/*====================================
 FOCUS MODE
====================================*/

function toggleFocusMode(){

    focusMode = !focusMode;

    document.body.classList.toggle(
        "focus-mode",
        focusMode
    );

    const focusBtn =
        document.getElementById("focusBtn");

    if(focusBtn){

        focusBtn.classList.toggle(
            "active",
            focusMode
        );

    }

}
/*====================================
 GET CURRENT DIGEST
====================================*/

function getCurrentDigest(){

    return currentDigest;

}

/*====================================
 START ENGINE
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    loadTodayDigest
);