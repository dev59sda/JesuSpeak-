/*====================================
JESUSPEAK HOME CONTROLLER
====================================*/

function continueReading(){

    const book = localStorage.getItem("lastBook");
    const chapter = localStorage.getItem("lastChapter");

    if(!book || !chapter){

        alert("You have not started reading yet.");
        return;

    }

    window.location.href =
        "chapter.html?book=" +
        book +
        "&chapter=" +
        chapter;

}

function openClassroom(){

    showPopup();

}

function showPopup(){

    const popup = document.getElementById("popupOverlay");

    if(popup){
        popup.style.display = "flex";
    }

}

function closePopup(){

    const popup = document.getElementById("popupOverlay");

    if(popup){
        popup.style.display = "none";
    }

}

function proceedToClassroom(){

    window.open(
        "https://classroom.google.com/c/NzcwNjM5MzYzMzk4?cjc=64zjycpr",
        "_blank"
    );

}

if("serviceWorker" in navigator){

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("service-worker.js")
            .then(() => {
                console.log("Service Worker Registered");
            })
            .catch(error => {
                console.log(error);
            });

    });

}