
// Dark and Light Mode

const themeToggle = document.getElementById("theme-toggle");

// Get saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
}

// Update theme button
function updateThemeButton() {

    const isDark = document.documentElement.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

// Change theme on click
themeToggle.addEventListener("click", function () {

    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateThemeButton();

});

// Update icon when page loads
updateThemeButton();



// Admin Login Functionality

const adminLoginForm = document.getElementById("admin-login-form");

const adminEmail = document.getElementById("admin-email");

const adminPassword = document.getElementById("admin-password");

const loginError = document.getElementById("login-error");


// Demo Admin Credentials

const correctEmail = "admin@internsite.demo";

const correctPassword = "Demo1234";


// Login Form Submit

adminLoginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = adminEmail.value.trim().toLowerCase();

    const password = adminPassword.value;

    loginError.textContent = "";


    if (email === correctEmail && password === correctPassword) {

        // Admin Information

        const adminData = {
            id: 1,
            name: "Administrator",
            email: email,
            role: "admin",
            loginTime: new Date().toISOString()
        };


        // Save Admin Details in LocalStorage

        localStorage.setItem(
            "adminData",
            JSON.stringify(adminData)
        );


        // Save Admin Login History

        const loginHistory = JSON.parse(
            localStorage.getItem("adminLoginHistory") || "[]"
        );

        loginHistory.push(adminData);

        localStorage.setItem(
            "adminLoginHistory",
            JSON.stringify(loginHistory)
        );


        // Create Demo Login Session

        sessionStorage.setItem("adminLoggedIn", "true");


        // Open Admin Dashboard

        window.location.href = "./index.html";

    } else {

        loginError.textContent = "Invalid admin email or password.";

    }

});