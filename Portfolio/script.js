
// Mobile Menu

let menu = document.getElementById("menuToggle");

let nav = document.getElementById("navLinks");

menu.addEventListener("click", function() {

    nav.classList.toggle("show");

    if (nav.classList.contains("show")) {

        menu.innerHTML = "✕";

    } else {

        menu.innerHTML = "☰";

    }

});


// Close Menu After Clicking a Link

let links = document.querySelectorAll("#navLinks a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        nav.classList.remove("show");

        menu.innerHTML = "☰";

    });

});


// Automatic Current Year

document.getElementById("year").innerHTML =
    new Date().getFullYear();
