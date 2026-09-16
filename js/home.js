/*====================================
 JESUSPEAK HOME CONTROLLER V3.0
====================================*/


/*====================================
 CONTINUE READING
====================================*/

function continueReading(){

    const book =
        localStorage.getItem("lastBook");

    const chapter =
        localStorage.getItem("lastChapter");


    if(!book || !chapter){

        alert(
            "You have not started reading yet."
        );

        return;
    }


    window.location.href =
        "chapter.html?book=" +
        book +
        "&chapter=" +
        chapter;

}


/*====================================
 CLASSROOM
====================================*/

function openClassroom(){

    showPopup();

}


function showPopup(){

    const popup =
        document.getElementById(
            "popupOverlay"
        );


    if(popup){

        popup.style.display =
            "flex";

    }

}


function closePopup(){

    const popup =
        document.getElementById(
            "popupOverlay"
        );


    if(popup){

        popup.style.display =
            "none";

    }

}


function proceedToClassroom(){

    window.open(
        "https://classroom.google.com/c/NzcwNjM5MzYzMzk4",
        "_blank"
    );

}


function joinAsStudent(){

    window.open(
        "https://classroom.google.com/c/NzcwNjM5MzYzMzk4?cjc=64zjycpr",
        "_blank"
    );

}


/*====================================
 TOGGLE FAVORITES
====================================*/

function toggleFavorites(){

    const panel =
        document.getElementById(
            "favoritesPanel"
        );


    if(!panel) return;


    panel.classList.toggle(
        "hidden"
    );


    /*--------------------------------
      LOAD SAVED FAVORITES
    --------------------------------*/

    if(
        !panel.classList.contains(
            "hidden"
        )
    ){

        if(
            typeof viewFavorites ===
            "function"
        ){

            viewFavorites();

        }

    }

}


/*====================================
 OPEN FAVORITES FROM HASH
====================================*/

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if(
            window.location.hash ===
            "#favorites"
        ){

            const panel =
                document.getElementById(
                    "favoritesPanel"
                );


            if(panel){

                panel.classList.remove(
                    "hidden"
                );


                if(
                    typeof viewFavorites ===
                    "function"
                ){

                    viewFavorites();

                }

            }

        }

    }
);


/*====================================
 SERVICE WORKER
====================================*/

if(
    "serviceWorker" in navigator
){

    window.addEventListener(
        "load",
        () => {

            navigator.serviceWorker
                .register(
                    "service-worker.js"
                )
                .then(
                    () => {

                        console.log(
                            "Service Worker Registered"
                        );

                    }
                )
                .catch(
                    error => {

                        console.log(
                            error
                        );

                    }
                );

        }
    );

}