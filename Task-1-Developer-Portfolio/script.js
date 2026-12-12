
/* =====================================
   1. SELECT HTML ELEMENTS
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

const themeToggle = document.getElementById("themeToggle");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechnologies = document.getElementById("modalTechnologies");
const modalStatus = document.getElementById("modalStatus");
const modalLink = document.getElementById("modalLink");


/* =====================================
   2. MOBILE HAMBURGER MENU
===================================== */

menuToggle.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* Close mobile menu after clicking navigation */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   3. DARK AND LIGHT THEME
===================================== */

function updateThemeButton() {

    const isLight =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

}


// Restore saved theme

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

}

updateThemeButton();


// Switch theme when clicked

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const currentTheme =
        document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

    localStorage.setItem("portfolioTheme", currentTheme);

    updateThemeButton();

});


/* =====================================
   4. PROJECT INFORMATION
===================================== */

const projects = {

    taskflow: {

        title: "TaskFlow Productivity App",

        description:
            "TaskFlow is a productivity application built using HTML, CSS and JavaScript. Users can add, edit, delete and manage tasks. It includes task categories, due dates, completion status, filters and LocalStorage to save tasks in the browser.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "LocalStorage"
        ],

        status: "Completed",

        link: ""

    },


    weatherly: {

        title: "Weatherly Live Weather Dashboard",

        description:
            "Weatherly is a responsive weather dashboard that retrieves live weather information using the OpenWeather API. It displays current temperature, weather conditions, humidity, wind speed, pressure, five-day forecasts, hourly forecasts and other city information.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Fetch API",
            "OpenWeather API"
        ],

        status: "Completed",

        link: ""

    },


    grahlaxmi: {

        title: "GrahLaxmi E-commerce Website",

        description:
            "GrahLaxmi is a clothing e-commerce project with a luxury-inspired design. It is being developed using the MERN stack and includes product collections, shopping cart functionality and a backend connected to MongoDB.",

        technologies: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB"
        ],

        status: "In Progress",

        link: ""

    },


    eraflow: {

        title: "EraFlow Website",

        description:
            "EraFlow is a completed web development project created during industrial training. It provided practical experience in designing and developing modern web interfaces.",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        status: "Completed",

        link: ""

    },


    estate: {

        title: "Real Estate Management System",

        description:
            "A MERN stack capstone project designed to manage real estate properties. It includes separate user dashboards, property listings, buyer and seller features and messaging functionality. The project is currently under development.",

        technologies: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB"
        ],

        status: "In Progress",

        link: ""

    },



    greennest: {

        title: "GreenNest Organic Products Website",

        description:
            "GreenNest is an organic product selling website developed to showcase natural and organic products. It focuses on a clean user interface and a user-friendly shopping experience.",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        status: "Completed",

        link: ""

    }


};


/* =====================================
   5. OPEN PROJECT MODAL
===================================== */

const projectButtons =
    document.querySelectorAll(".project-details-btn");

projectButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const projectId = button.dataset.project;

        const project = projects[projectId];

        if (!project) return;

        modalTitle.textContent = project.title;

        modalDescription.textContent = project.description;

        modalStatus.textContent =
            "Project Status: " + project.status;

        modalTechnologies.innerHTML = "";

        project.technologies.forEach(function (technology) {

            const tag = document.createElement("span");

            tag.textContent = technology;

            modalTechnologies.appendChild(tag);

        });


        // Display project link only if a real link is provided.

        if (project.link) {

            modalLink.href = project.link;

            modalLink.classList.remove("hidden");

        }

        else {

            modalLink.classList.add("hidden");

            modalLink.removeAttribute("href");

        }


        projectModal.classList.remove("hidden");

        document.body.style.overflow = "hidden";

        modalClose.focus();

    });

});


/* =====================================
   6. CLOSE PROJECT MODAL
===================================== */

function closeProjectModal() {

    projectModal.classList.add("hidden");

    document.body.style.overflow = "";

}


modalClose.addEventListener("click", closeProjectModal);


// Close when clicking outside the modal box

projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {

        closeProjectModal();

    }

});


// Close modal using Escape key

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        !projectModal.classList.contains("hidden")
    ) {

        closeProjectModal();

    }

});


/* =====================================
   7. CURRENT YEAR IN FOOTER
===================================== */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =====================================
   8. ACTIVE NAVIGATION LINK
===================================== */

const sections =
    document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* =====================================
   9. INITIAL SETUP
===================================== */

console.log("Developer Portfolio Loaded Successfully!");
