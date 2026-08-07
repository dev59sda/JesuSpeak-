/* ==========================================
   JESUSPEAK READING HUB ENGINE v1.0
========================================== */


const readingSections = {

    gospel: "reader.html",

    digest: "digest.html",

    books: "books.html",

    devotionals: "devotionals.html",

    boldmission: "articles.html",

    future: "future.html"

};



/* ==========================================
   OPEN READING CONTENT
========================================== */

function openReading(section){


    const page =
        readingSections[section];


    if(page){

        window.location.href = page;

    } else {

        console.error(
            "Reading section not available:",
            section
        );

    }

}



/* ==========================================
   GOSPEL READER
========================================== */

function openGospel(book, chapter = 1){


    window.location.href =
    `reader.html?book=${book}&chapter=${chapter}`;


}



/* ==========================================
   TODAY'S DIGEST
========================================== */

function openDigest(){


    window.location.href =
    "digest.html";


}



/* ==========================================
   CHRISTIAN BOOKS
========================================== */

function openBooks(){


    window.location.href =
    "books.html";


}



/* ==========================================
   DEVOTIONALS
========================================== */

function openDevotionals(){


    window.location.href =
    "devotionals.html";


}



/* ==========================================
   BOLDMISSION ARTICLES
========================================== */

function openBoldMission(){


    window.location.href =
    "articles.html";


}



/* ==========================================
   FUTURE ARTICLES
========================================== */

function openFutureArticles(){


    window.location.href =
    "future.html";


}