// HOME PAGE ANIMATION
const revealElements = document.querySelectorAll(
    ".home-hero, .home-intro, .home-feature, .home-quote"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}

// ACTIVE NAVIGATION
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});

// WELCOME PAGE
const nameArea = document.getElementById("nameArea");
const visitorName = document.getElementById("visitorName");
const continueButton = document.getElementById("continueButton");
const guestButton = document.getElementById("guestButton");
const greetingArea = document.getElementById("greetingArea");
const greetingName = document.getElementById("greetingName");

function showGreeting(name) {
    if if (!nameArea  !greetingArea  !greetingName) {
    return;    }

    greetingName.textContent = name
        ? "Welcome, " + name + "!"
        : "Welcome, Guest!";

    nameArea.style.display = "none";
    greetingArea.style.display = "block";
}

// CONTINUE BUTTON
if (continueButton && visitorName) {
    continueButton.addEventListener("click", function () {
        const name = visitorName.value.trim();

        if (name === "") {
            alert("Please enter your name first!");
            visitorName.focus();
            return;
        }

        showGreeting(name);
    });
}

// GUEST BUTTON
if (guestButton) {
    guestButton.addEventListener("click", function () {
        showGreeting("");
    });
}

// PRESS ENTER TO CONTINUE
if (visitorName && continueButton) {
    visitorName.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            continueButton.click();
        }
    });
}

// ENVELOPE ANIMATION
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

if (envelope && openButton) {
    openButton.addEventListener("click", function () {
        envelope.classList.add("open");
        openButton.textContent = "YOUR LETTER IS OPEN ✧";
        openButton.disabled = true;
    });
}
