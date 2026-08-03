/* ==========================================
   JESUSPEAK READING ENGINE v1.0
========================================== */

const FONT_KEY = "jesuspeakReaderFont";

const root = document.documentElement;

// Load saved font size
let currentSize = parseInt(localStorage.getItem(FONT_KEY)) || 22;

applyFontSize(currentSize);

function applyFontSize(size){

    if(size < 16) size = 16;

    if(size > 34) size = 34;

    currentSize = size;

    root.style.setProperty(
        "--reader-font-size",
        currentSize + "px"
    );

    localStorage.setItem(FONT_KEY, currentSize);

}

function increaseFont(){
    applyFontSize(currentSize + 2);

}

function decreaseFont(){

    applyFontSize(currentSize - 2);

}

function resetFont(){

    applyFontSize(22);

}