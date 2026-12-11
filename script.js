

const themeToggle = document.getElementById("theme-toggle");


const html = document.documentElement;

const savedTheme = localStorage.getItem("theme");



if (savedTheme === "dark") {

    html.classList.add("dark");



    themeToggle.setAttribute("aria-label", "Switch to light mode");

}

themeToggle.addEventListener("click", function () {

    html.classList.toggle("dark");

    const isDark = html.classList.contains("dark");



    if (isDark) {


        themeToggle.setAttribute("aria-label", "Switch to light mode");

        localStorage.setItem("theme", "dark");

    } else {


        themeToggle.setAttribute("aria-label", "Switch to dark mode");

        localStorage.setItem("theme", "light");

    }



});

// MOBILE MENU AUTO CLOSE

const mobileMenu = document.getElementById("mobile-menu");

const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.removeAttribute("open");

    });

});

// CHARACTER COUNTER

const message = document.getElementById("contact-message");

const messageCounter = document.getElementById("message-counter");

function updateCounter() {

    const characterCount = message.value.length;

    messageCounter.textContent = `${characterCount} / 200`;

}

message.addEventListener("input", updateCounter);

updateCounter();

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

const contactName = document.getElementById("contact-name");

const contactEmail = document.getElementById("contact-email");

const nameError = document.getElementById("name-error");



const emailError = document.getElementById("email-error");



const messageError = document.getElementById("message-error");




const formSuccess = document.getElementById("form-success");




function showError(input, errorElement, errorMessage) {

    errorElement.textContent = errorMessage;

    input.classList.add("field-error");

    input.setAttribute("aria-invalid", "true");

}


function clearError(input, errorElement) {

    errorElement.textContent = "";

    input.classList.remove("field-error");

    input.removeAttribute("aria-invalid");

}



contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formSuccess.classList.add("hidden");

    let isValid = true;

    // CLEAR PREVIOUS ERRORS

    clearError(contactName, nameError);
    clearError(contactEmail, emailError);
    clearError(message, messageError);

    // NAME VALIDATION

    if (contactName.value.trim() === "") {
        showError(contactName, nameError, "Name is required.");
        isValid = false;
    }

    // EMAIL VALIDATION

    if (contactEmail.value.trim() === "") {
        showError(contactEmail, emailError, "Email is required.");
        isValid = false;
    } else if (contactEmail.validity.typeMismatch) {
        showError(contactEmail, emailError, "Invalid email address.");
        isValid = false;
    }

    // MESSAGE VALIDATION

    if (message.value.trim() === "") {
        showError(message, messageError, "Message is required.");
        isValid = false;
    } else if (message.value.length > 200) {
        showError(message, messageError, "Maximum 200 characters allowed.");
        isValid = false;
    }

    // FINAL RESULT

    if (isValid) {

        const formData = {
            name: contactName.value.trim(),
            email: contactEmail.value.trim(),
            message: message.value.trim()
        };


        const savedData = localStorage.getItem("contactSubmissions");

        const previousData = JSON.parse(savedData);

        let submissions = [];

        if (Array.isArray(previousData)) {
            submissions = previousData;
        } else if (previousData !== null) {
            submissions = [previousData];
        }

        submissions.push(formData);

        const jsonData = JSON.stringify(submissions);

        localStorage.setItem("contactSubmissions", jsonData);




        formSuccess.textContent = "Form validation successful!";

        formSuccess.classList.remove("hidden");

        contactForm.reset();

        updateCounter();

    }

});




contactName.addEventListener("input", function () {

    if (contactName.value.trim() !== "") {

        clearError(contactName, nameError);

    }

});

contactEmail.addEventListener("input", function () {

    if (contactEmail.value.trim() !== "" &&
        !contactEmail.validity.typeMismatch) {

        clearError(contactEmail, emailError);

    }

});

message.addEventListener("input", function () {

    if (message.value.trim() !== "" &&
        message.value.length <= 200) {

        clearError(message, messageError);

    }

});

contactForm.addEventListener("input", function () {

    formSuccess.classList.add("hidden");

});






// SCROLL PROGRESS INDICATOR

const scrollProgress = document.getElementById("scroll-progress");

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0;

    scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();





// SCROLL SPY - ACTIVE NAVBAR

const spySections = document.querySelectorAll(
    "#home, #features, #contact"
);

const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {

    let currentSection = "home";

    spySections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }
    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }
    });
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();





// REPEATED SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        } else {

            entry.target.classList.remove("visible");

        }

    });

});

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});
