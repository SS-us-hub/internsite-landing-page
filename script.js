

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


        // Get existing messages

        const savedData = JSON.parse(
            localStorage.getItem("contactSubmissions") || "[]"
        );

        const submissions = Array.isArray(savedData)
            ? savedData
            : savedData ? [savedData] : [];


        // Get existing users

        const users = JSON.parse(
            localStorage.getItem("users") || "[]"
        );

        const email = formData.email.trim().toLowerCase();

        const contactTime = new Date().toISOString();


        // Find existing user

        let user = users.find(function (item) {
            return item.email.toLowerCase() === email;
        });


        // Update existing user

        if (user) {

            user.lastContact = contactTime;

            user.totalMessages =
                (Number(user.totalMessages) || 0) + 1;

        } else {

            // Create new user

            user = {
                id: crypto.randomUUID(),
                name: formData.name,
                email: email,
                createdAt: contactTime,
                lastContact: contactTime,
                totalMessages: 1
            };

            users.push(user);

        }



        // Create contact message

        const newContactMessage = {

            id: crypto.randomUUID(),
            userId: user.id,
            name: formData.name,
            email: email,
            message: formData.message,
            createdAt: contactTime,
            status: "Unread"

        };


        // Save contact message

        submissions.push(newContactMessage);


        // Get contact history

        const contactHistory = JSON.parse(
            localStorage.getItem("contactHistory") || "[]"
        );


        // Save submission history

        contactHistory.push({

            id: newContactMessage.id,
            userId: user.id,
            name: formData.name,
            email: email,
            createdAt: contactTime,
            status: "Submitted"

        });


        // Save history in LocalStorage

        localStorage.setItem(
            "contactHistory",
            JSON.stringify(contactHistory)
        );



        // Save users

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // Save messages

        localStorage.setItem(
            "contactSubmissions",
            JSON.stringify(submissions)
        );




        formSuccess.textContent = "Your message has been saved successfully!";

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




// =====================================
// WEBSITE SERVICES SYNCHRONIZATION
// =====================================

const websiteServicesList =
    document.getElementById("website-services-list");


if (websiteServicesList) {

    // Preserve Original Card Designs

    const originalCards = new Map();

    websiteServicesList
        .querySelectorAll("[data-service-card]")
        .forEach(function (card) {

            originalCards.set(
                card.dataset.serviceId,
                card
            );

        });


    // Template for Newly Created Services

    const newServiceTemplate = originalCards
        .get("original-clean-code")
        ?.cloneNode(true);


    // Render Website Services

    function renderWebsiteServices() {

        let services;

        try {

            // Wait for Original Services Import

            if (
                localStorage.getItem(
                    "originalServicesImported"
                ) !== "true"
            ) {
                return;
            }


            services = JSON.parse(
                localStorage.getItem("services") || "[]"
            );

            if (!Array.isArray(services)) {
                return;
            }

        } catch (error) {

            console.error(
                "Unable to load services.",
                error
            );

            return;

        }


        // Only Published Services

        const publishedServices = services.filter(
            function (service) {

                return service.status === "Published";

            }
        );


        // Prepare Updated Website Cards

        const fragment =
            document.createDocumentFragment();


        publishedServices.forEach(
            function (service, index) {

                // Find Original Card

                let card = originalCards.get(service.id);


                // Create Card for New Service

                if (!card) {

                    if (!newServiceTemplate) {
                        return;
                    }

                    card = newServiceTemplate.cloneNode(true);

                    card.dataset.serviceId = String(service.id);


                    // Ensure Dynamic Card is Visible

                    card.classList.remove(
                        "reveal",
                        "reveal-delay-1",
                        "reveal-delay-2"
                    );

                }


                // Find Card Text Elements

                const textContainer =
                    card.querySelector(".mt-auto");

                const title =
                    textContainer.querySelector("h3");

                const paragraphs =
                    textContainer.querySelectorAll("p");

                const category = paragraphs[0];

                const description = paragraphs[1];


                // Update Service Title

                title.textContent = service.name;


                // Update Service Description

                description.textContent =
                    service.description;


                // Update Service Category

                const number =
                    String(index + 1).padStart(2, "0");

                category.textContent =
                    number + " / " +
                    (service.category || "SERVICES");


                // Add Card

                fragment.appendChild(card);

            }
        );


        // Empty State

        if (publishedServices.length === 0) {

            const message = document.createElement("p");

            message.className =
                "col-span-full py-8 text-center text-slate-700 dark:text-slate-300";

            message.textContent =
                "No services available at the moment.";

            fragment.appendChild(message);

        }


        // Display Updated Services

        websiteServicesList.replaceChildren(fragment);

    }


    // Display Services on Page Load

    renderWebsiteServices();


    // Detect Admin Panel Changes

    window.addEventListener("storage", function (event) {

        if (
            event.key === "services" ||
            event.key === "originalServicesImported" ||
            event.key === null
        ) {

            renderWebsiteServices();

        }

    });

}