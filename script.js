/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");

const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("mobile-open");

});


/* =========================
   CLOSE MOBILE MENU
========================= */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("mobile-open");

    });

});


/* =========================
   SCROLL ANIMATION
========================= */

const animatedElements =
    document.querySelectorAll(
        ".hero-content, .section, .resume-content"
    );


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


animatedElements.forEach(function (element) {

    observer.observe(element);

});


/* =========================
   HERO LOAD ANIMATION
========================= */

window.addEventListener("load", function () {

    const hero =
        document.querySelector(".hero-content");

    hero.classList.add("show");

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll("section[id]");

const links =
    document.querySelectorAll(".navbar nav a");


window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    links.forEach(function (link) {

        link.style.color = "#b8c7dd";

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.style.color = "#60a5fa";

        }

    });

});