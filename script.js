// --------------------------------------------------
// JAVASCRIPT FILE FOR COOKIE OPERATIONS
// This file handles Set, Get, Delete, and Display
// cookie functions
// --------------------------------------------------

// Function to set a cookie
function setCookie(name, value, days) {
    let expires = "";

    // Set expiry date if days are given
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }

    // Store cookie in browser
    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";

    // Show result in output box
    document.getElementById("output").innerHTML =
        name + " has been set with value: " + value;
}

// Function to get a cookie by name
function getCookie(name) {
    let cookieName = name + "=";
    let cookiesArray = document.cookie.split(";");

    for (let i = 0; i < cookiesArray.length; i++) {
        let c = cookiesArray[i].trim();

        // Check whether current cookie starts with cookieName
        if (c.indexOf(cookieName) === 0) {
            let value = decodeURIComponent(c.substring(cookieName.length, c.length));

            document.getElementById("output").innerHTML =
                name + " value is: " + value;
            return;
        }
    }

    // If cookie not found
    document.getElementById("output").innerHTML =
        name + " is not found.";
}

// Function to delete a cookie
function deleteCookie(name) {
    // Set the expiry date to past date so browser removes it
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

    document.getElementById("output").innerHTML =
        name + " has been deleted.";
}

// Function to display all stored cookies
function displayAllCookies() {
    if (document.cookie === "") {
        document.getElementById("output").innerHTML =
            "No cookies are stored.";
    } else {
        document.getElementById("output").innerHTML =
            "All stored cookies:<br>" + document.cookie;
    }
}

// Function to set cookie1
function setCookie1() {
    setCookie("cookie1", "This is Cookie1", 7);
}

// Function to set cookie2
function setCookie2() {
    setCookie("cookie2", "This is Cookie2", 7);
}

// Function to get cookie1
function getCookie1() {
    getCookie("cookie1");
}

// Function to get cookie2
function getCookie2() {
    getCookie("cookie2");
}

// Function to delete cookie1
function deleteCookie1() {
    deleteCookie("cookie1");
}

// Function to delete cookie2
function deleteCookie2() {
    deleteCookie("cookie2");
}