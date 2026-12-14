
// Read Admin Data from LocalStorage

const adminData = JSON.parse(
    localStorage.getItem("adminData") || "null"
);

const adminName = document.getElementById("admin-name");

if (adminData) {
    adminName.textContent = adminData.name;
}


// Dark and Light Mode

const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {

    const isDark = document.documentElement.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀" : "☾";

}

themeToggle.addEventListener("click", function () {

    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateThemeButton();

});

updateThemeButton();


// Admin Logout

const logoutButton = document.getElementById("admin-logout");

logoutButton.addEventListener("click", function () {

    sessionStorage.removeItem("adminLoggedIn");

    window.location.replace("./login.html");

});



// Read Array Data from LocalStorage

function getStoredArray(key) {

    try {

        const data = JSON.parse(
            localStorage.getItem(key)
        );

        if (Array.isArray(data)) {
            return data;
        }

        if (data && typeof data === "object") {
            return [data];
        }

        return [];

    } catch (error) {

        return [];

    }

}


// Update Dashboard Statistics

function updateDashboardStats() {

    const users = getStoredArray("users");

    const services = getStoredArray("services");

    const messages = getStoredArray("contactSubmissions");


    const publishedServices = services.filter(function (service) {

        return service.status === "Published";

    });


    const unreadMessages = messages.filter(function (message) {

        return message.read !== true;

    });


    document.getElementById("total-users").textContent =
        users.length;

    document.getElementById("total-services").textContent =
        publishedServices.length;

    document.getElementById("total-messages").textContent =
        messages.length;

    document.getElementById("unread-messages").textContent =
        unreadMessages.length;

}

updateDashboardStats();


// Update Statistics When Storage Changes

window.addEventListener("storage", updateDashboardStats);





// Dashboard Contact Submissions Chart

function renderLoginChart() {

    const history = getStoredArray("contactHistory");

    renderAnalyticsBars(
        "login-chart",
        history,
        7
    );

    const chartDays = document.getElementById("chart-days");

    if (chartDays) {

        chartDays.replaceChildren();

        chartDays.style.display = "none";

    }

}




// Dashboard Website Users Chart

function renderUserChart() {

    const users = getStoredArray("users");

    const userChart = document.getElementById("user-chart");

    if (!userChart) return;


    const firstTimeUsers = users.filter(function (user) {

        return Number(user.totalMessages) <= 1;

    }).length;


    const returningUsers = users.filter(function (user) {

        return Number(user.totalMessages) > 1;

    }).length;


    const totalUsers = users.length;


    const percentage = totalUsers > 0

        ? (firstTimeUsers / totalUsers) * 100

        : 0;


    userChart.style.background = totalUsers > 0

        ? `conic-gradient(
            #059669 0% ${percentage}%,
            #64748b ${percentage}% 100%
        )`

        : "#94a3b8";


    document.getElementById("chart-total-users")
        .textContent = totalUsers;


    document.getElementById("chart-active-users")
        .textContent = firstTimeUsers;


    document.getElementById("chart-inactive-users")
        .textContent = returningUsers;

}



// Display Charts

renderLoginChart();

renderUserChart();


// Update Charts on Storage Changes

window.addEventListener("storage", function () {

    renderLoginChart();

    renderUserChart();

});




// Display Recent Contact Messages

function renderRecentInquiries() {

    const messages = getStoredArray("contactSubmissions");

    const container = document.getElementById("recent-inquiries");

    container.innerHTML = "";


    // Get Latest Three Messages

    const recentMessages = messages
        .slice()
        .reverse()
        .slice(0, 3);


    // Empty State

    if (recentMessages.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "management-description";

        emptyMessage.textContent = "No inquiries received yet.";

        container.appendChild(emptyMessage);

        return;

    }


    // Create Message Cards

    recentMessages.forEach(function (message) {

        const item = document.createElement("div");

        item.className = "inquiry-item";


        item.innerHTML = `

            <div class="flex items-center justify-between gap-3">

                <div class="flex min-w-0 items-center gap-3">

                    <div class="inquiry-avatar"></div>

                    <div class="min-w-0">

                        <h3 class="inquiry-name font-semibold"></h3>

                        <p class="inquiry-email break-all"></p>

                    </div>

                </div>

                <span class="message-status"></span>

            </div>

            <p class="inquiry-message"></p>

        `;


        item.querySelector(".inquiry-avatar").textContent =
            (message.name || "User").charAt(0).toUpperCase();


        item.querySelector(".inquiry-name").textContent =
            message.name || "Unknown User";


        item.querySelector(".inquiry-email").textContent =
            message.email || "";


        item.querySelector(".inquiry-message").textContent =
            message.message || "";


        // Message Status

        const status = item.querySelector(".message-status");

        if (message.read === true) {

            status.textContent = "Read";

            status.classList.add("read");

        } else {

            status.textContent = "Unread";

            status.classList.add("unread");

        }


        container.appendChild(item);

    });

}


// Quick Management Counts

function updateQuickManagement() {

    const services = getStoredArray("services");

    const users = getStoredArray("users");

    const messages = getStoredArray("contactSubmissions");


    document.getElementById("quick-services").textContent =
        services.length + " records";


    document.getElementById("quick-users").textContent =
        users.length + " records";


    document.getElementById("quick-messages").textContent =
        messages.length + " records";

}


// Initialize

renderRecentInquiries();

updateQuickManagement();


// Automatically Update Data

window.addEventListener("storage", function () {

    renderRecentInquiries();

    updateQuickManagement();

});




// Sidebar Navigation

const menuButtons = document.querySelectorAll(
    ".admin-menu[data-page]"
);

const adminPages = document.querySelectorAll(
    ".admin-page"
);

const pageTitle = document.getElementById("page-title");


// Page Titles

const pageTitles = {

    dashboard: "Dashboard",

    analytics: "Analytics",

    services: "Services",

    users: "Users",

    messages: "Contact Messages",

    "login-history": "Contact History",

    "activity-log": "Activity Log",

    profile: "My Profile"

};


// Open Selected Page

function showAdminPage(page) {

    const selectedPage = document.getElementById(
        page + "-content"
    );

    if (!selectedPage) {
        return;
    }


    // Hide All Pages

    adminPages.forEach(function (section) {

        section.classList.add("hidden");

    });


    // Show Selected Page

    selectedPage.classList.remove("hidden");


    // Remove Active Menu

    menuButtons.forEach(function (button) {

        button.classList.remove("active");

        button.removeAttribute("aria-current");

    });


    // Highlight Selected Menu

    const activeButton = document.querySelector(
        `.admin-menu[data-page="${page}"]`
    );

    if (activeButton) {

        activeButton.classList.add("active");

        activeButton.setAttribute("aria-current", "page");

    }


    // Update Header Title

    pageTitle.textContent = pageTitles[page];


    // Scroll to Top

    window.scrollTo(0, 0);

}


// Sidebar Click Events

menuButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const page = button.dataset.page;

        showAdminPage(page);

    });

});


// Quick Management Buttons

const quickButtons = document.querySelectorAll(
    "[data-target]"
);

quickButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const page = button.dataset.target;

        showAdminPage(page);

    });

});


// Default Dashboard Page

showAdminPage("dashboard");



// Display Admin Profile

function renderAdminProfile() {

    if (!adminData) {
        return;
    }


    // Admin Name

    document.getElementById("profile-name").textContent =
        adminData.name;


    // Admin Email

    document.getElementById("profile-email").textContent =
        adminData.email;


    // Admin ID

    document.getElementById("profile-id").textContent =
        adminData.id;


    // Full Name

    document.getElementById("profile-fullname").textContent =
        adminData.name;


    // Email Address

    document.getElementById("profile-email-address").textContent =
        adminData.email;


    // Account Role

    document.getElementById("profile-role").textContent =
        adminData.role;


    // Admin Avatar

    document.getElementById("profile-avatar").textContent =
        adminData.name.charAt(0).toUpperCase();


    // Last Login Time

    document.getElementById("profile-login-time").textContent =
        new Date(adminData.loginTime).toLocaleString();


    // Session Status

    const isLoggedIn =
        sessionStorage.getItem("adminLoggedIn") === "true";

    document.getElementById("profile-status").textContent =
        isLoggedIn ? "Active" : "Inactive";

}


// Initialize Profile

renderAdminProfile();






// Service Modal Elements

const serviceModal = document.getElementById("service-modal");

const addServiceBtn = document.getElementById("add-service-btn");

const closeServiceBtn = document.getElementById("close-service-modal");

const cancelServiceBtn = document.getElementById("cancel-service-modal");

const serviceForm = document.getElementById("service-form");


// Open Service Modal

let editingServiceId = null;


function openServiceModal() {

    editingServiceId = null;

    serviceForm.reset();

    document.getElementById("service-modal-title").textContent =
        "Add New Service";

    document.getElementById("service-modal-description").textContent =
        "Create a new service for your website.";

    document.getElementById("save-service-btn").textContent =
        "Save Service";

    document.getElementById("service-error").textContent = "";

    serviceModal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    document.getElementById("service-name").focus();

}



// Close Service Modal

function closeServiceModal() {

    serviceModal.classList.add("hidden");

    document.body.style.overflow = "";

    addServiceBtn.focus();

}


// Button Click Events

addServiceBtn.addEventListener("click", openServiceModal);

closeServiceBtn.addEventListener("click", closeServiceModal);

cancelServiceBtn.addEventListener("click", closeServiceModal);


// Close Modal on Outside Click

serviceModal.addEventListener("click", function (event) {

    if (event.target === serviceModal) {

        closeServiceModal();

    }

});


// Close Modal using Escape Key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        !serviceModal.classList.contains("hidden")) {

        closeServiceModal();

    }

});



// CREATE Service


// CREATE and UPDATE Service

serviceForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("service-name").value.trim();

    const description = document.getElementById("service-description").value.trim();

    const status = document.getElementById("service-status").value;

    const serviceError = document.getElementById("service-error");

    serviceError.textContent = "";


    // Validate Inputs

    if (name === "" || description === "") {

        serviceError.textContent = "Please complete all fields.";

        return;

    }


    // Get Existing Services

    const services = getStoredArray("services");


    // Duplicate Service Check

    const serviceExists = services.some(function (service) {

        return service.id !== editingServiceId &&
            service.name.toLowerCase() === name.toLowerCase();

    });

    if (serviceExists) {

        serviceError.textContent = "Service already exists.";

        return;

    }


    let successMessage = "";


    // UPDATE Operation

    if (editingServiceId !== null) {

        const serviceIndex = services.findIndex(function (service) {

            return service.id === editingServiceId;

        });

        if (serviceIndex === -1) {

            serviceError.textContent = "Service not found.";

            return;

        }


        services[serviceIndex] = {

            ...services[serviceIndex],

            name: name,

            description: description,

            status: status,

            updatedAt: new Date().toISOString()

        };

        successMessage = "Service updated successfully!";

    }


    // CREATE Operation

    else {

        const newService = {

            id: Date.now(),

            name: name,

            description: description,

            status: status,

            createdAt: new Date().toISOString()

        };

        services.push(newService);

        successMessage = "Service created successfully!";

    }


    // Save in LocalStorage

    try {

        localStorage.setItem(
            "services",
            JSON.stringify(services)
        );

    } catch (error) {

        serviceError.textContent = "Unable to save service.";

        return;

    }



    addAdminActivity(

        editingServiceId !== null ? "Updated" : "Created",

        name

    );



    // Refresh Services and Dashboard

    renderServices();

    updateDashboardStats();

    updateQuickManagement();


    // Reset Editing State

    editingServiceId = null;


    // Close Modal

    closeServiceModal();

    alert(successMessage);

});







// READ, SEARCH and FILTER Services

function renderServices() {

    const services = getStoredArray("services");

    const servicesList = document.getElementById("services-list");

    const servicesEmpty = document.getElementById("services-empty");

    const searchValue = document.getElementById("service-search")
        .value.trim().toLowerCase();

    const filterValue = document.getElementById("service-filter").value;


    // Clear Previous Cards

    servicesList.replaceChildren();


    // Update Statistics

    document.getElementById("service-total").textContent =
        services.length;

    document.getElementById("service-published").textContent =
        services.filter(s => s.status === "Published").length;

    document.getElementById("service-drafts").textContent =
        services.filter(s => s.status === "Draft").length;


    // Search and Filter Services

    const filteredServices = services.filter(function (service) {

        const matchesSearch =
            service.name.toLowerCase().includes(searchValue) ||
            service.description.toLowerCase().includes(searchValue);

        const matchesStatus =
            filterValue === "All" ||
            service.status === filterValue;

        return matchesSearch && matchesStatus;

    });


    // Empty State

    if (filteredServices.length === 0) {

        servicesEmpty.classList.remove("hidden");

        servicesEmpty.querySelector("h3").textContent =
            services.length === 0
                ? "No Services Found"
                : "No Matching Services";

        servicesEmpty.querySelector("p").textContent =
            services.length === 0
                ? "Add your first service to get started."
                : "Try another search or filter.";

        return;

    }

    servicesEmpty.classList.add("hidden");


    // Generate Cards

    filteredServices.forEach(function (service) {

        const card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `

            <div class="flex items-center justify-between">

                <div class="service-card-icon">◆</div>

                <span class="service-badge"></span>

            </div>

            <h3 class="service-card-name"></h3>

            <p class="service-card-description"></p>

            <hr class="my-4 border-slate-200 dark:border-slate-700">

            <p class="service-card-date"></p>

            <div class="mt-4 flex flex-wrap gap-2">

                <button type="button" class="service-view-btn">
                    View
                </button>

                <button type="button" class="service-edit-btn">
                    ✎ Edit
                </button>

                <button type="button" class="service-delete-btn">
                    Delete
                </button>

            </div>

        `;


        // Service Details

        card.querySelector(".service-card-name").textContent =
            service.name;

        card.querySelector(".service-card-description").textContent =
            service.description;


        // Service Status

        const badge = card.querySelector(".service-badge");

        badge.textContent = service.status;

        badge.classList.add(
            service.status === "Published" ? "published" : "draft"
        );


        // Created Date

        card.querySelector(".service-card-date").textContent =
            "Created: " + formatServiceDate(service.createdAt);


        // View Button

        card.querySelector(".service-view-btn")
            .addEventListener("click", function () {

                openViewServiceModal(service.id);

            });


        // Edit Button

        card.querySelector(".service-edit-btn")
            .addEventListener("click", function () {

                openEditServiceModal(service.id);

            });


        // Delete Button

        card.querySelector(".service-delete-btn")
            .addEventListener("click", function () {

                openDeleteServiceModal(service.id);

            });


        // Display Card

        servicesList.appendChild(card);

    });

}



// Load Services on Page Refresh

renderServices();


// Update Services from Other Tabs

window.addEventListener("storage", renderServices);





// Open Edit Service Modal

function openEditServiceModal(serviceId) {

    const services = getStoredArray("services");

    const service = services.find(function (item) {

        return item.id === serviceId;

    });

    if (!service) {
        return;
    }

    editingServiceId = serviceId;


    // Change Modal Heading

    document.getElementById("service-modal-title").textContent =
        "Edit Service";

    document.getElementById("service-modal-description").textContent =
        "Update your existing service details.";

    document.getElementById("save-service-btn").textContent =
        "Update Service";


    // Fill Existing Service Details

    document.getElementById("service-name").value =
        service.name;

    document.getElementById("service-description").value =
        service.description;

    document.getElementById("service-status").value =
        service.status;


    // Open Modal

    document.getElementById("service-error").textContent = "";

    serviceModal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    document.getElementById("service-name").focus();

}





// Delete Service Modal

let deletingServiceId = null;

const deleteServiceModal =
    document.getElementById("delete-service-modal");


// Open Delete Modal

function openDeleteServiceModal(serviceId) {

    const services = getStoredArray("services");

    const service = services.find(function (item) {

        return item.id === serviceId;

    });

    if (!service) {
        return;
    }

    deletingServiceId = serviceId;

    document.getElementById("delete-service-name").textContent =
        service.name;

    deleteServiceModal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    document.getElementById("cancel-delete-service").focus();

}


// Close Delete Modal

function closeDeleteServiceModal() {

    deletingServiceId = null;

    deleteServiceModal.classList.add("hidden");

    document.body.style.overflow = "";

}


// Cross Button

document.getElementById("close-delete-modal")
    .addEventListener("click", closeDeleteServiceModal);


// Cancel Button

document.getElementById("cancel-delete-service")
    .addEventListener("click", closeDeleteServiceModal);


// Outside Click

deleteServiceModal.addEventListener("click", function (event) {

    if (event.target === deleteServiceModal) {

        closeDeleteServiceModal();

    }

});


// Escape Key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        !deleteServiceModal.classList.contains("hidden")) {

        closeDeleteServiceModal();

    }

});




// Confirm Delete Service

document.getElementById("confirm-delete-service")
    .addEventListener("click", function () {

        // Check Selected Service

        if (deletingServiceId === null) {
            return;
        }


        // Get Existing Services

        const services = getStoredArray("services");


        // Remove Selected Service

        const updatedServices = services.filter(function (service) {

            return service.id !== deletingServiceId;

        });


        // Save Updated Services

        try {

            localStorage.setItem(
                "services",
                JSON.stringify(updatedServices)
            );

        } catch (error) {

            alert("Unable to delete service.");

            return;

        }


        // Refresh Services

        renderServices();


        // Update Dashboard Statistics

        updateDashboardStats();

        updateQuickManagement();


        // Close Confirmation Modal

        closeDeleteServiceModal();


        // Success Message

        alert("Service deleted successfully!");

    });






// =====================================
// FORMAT SERVICE DATE
// =====================================

function formatServiceDate(value) {

    if (!value) {
        return "—";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return date.toLocaleString();

}


// =====================================
// SEARCH AND FILTER
// =====================================

document.getElementById("service-search")
    .addEventListener("input", renderServices);

document.getElementById("service-filter")
    .addEventListener("change", renderServices);


// =====================================
// VIEW SERVICE DETAILS
// =====================================

const viewServiceModal =
    document.getElementById("view-service-modal");

let viewPreviousFocus = null;


function openViewServiceModal(serviceId) {

    const services = getStoredArray("services");

    const service = services.find(function (item) {

        return item.id === serviceId;

    });

    if (!service) {
        return;
    }

    viewPreviousFocus = document.activeElement;

    document.getElementById("view-service-id").textContent =
        service.id;

    document.getElementById("view-service-name").textContent =
        service.name;

    document.getElementById("view-service-description").textContent =
        service.description;

    document.getElementById("view-service-status").textContent =
        service.status;

    document.getElementById("view-service-created").textContent =
        formatServiceDate(service.createdAt);

    document.getElementById("view-service-updated").textContent =
        formatServiceDate(service.updatedAt);

    viewServiceModal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    document.getElementById("close-view-service").focus();

}


function closeViewServiceModal() {

    viewServiceModal.classList.add("hidden");

    document.body.style.overflow = "";

    if (viewPreviousFocus && viewPreviousFocus.isConnected) {
        viewPreviousFocus.focus();
    }

}


document.getElementById("close-view-service")
    .addEventListener("click", closeViewServiceModal);


document.getElementById("cancel-view-service")
    .addEventListener("click", closeViewServiceModal);


viewServiceModal.addEventListener("click", function (event) {

    if (event.target === viewServiceModal) {

        closeViewServiceModal();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        !viewServiceModal.classList.contains("hidden")) {

        closeViewServiceModal();

    }

});


// =====================================
// ADMIN ACTIVITY LOG
// =====================================

function addAdminActivity(action, serviceName) {

    const activities = getStoredArray("adminActivity");

    const activity = {

        id: Date.now(),

        action: action,

        module: "Services",

        description: action + " service: " + serviceName,

        admin: adminData ? adminData.name : "Administrator",

        createdAt: new Date().toISOString()

    };

    activities.unshift(activity);

    try {

        localStorage.setItem(
            "adminActivity",
            JSON.stringify(activities)
        );

    } catch (error) {

        alert("Service saved, but activity log could not be saved.");

        return;

    }

    renderAdminActivity();

}


// Display Activity Log

function renderAdminActivity() {

    const activities = getStoredArray("adminActivity");

    const activityList =
        document.getElementById("activity-list");

    const activityEmpty =
        document.getElementById("activity-empty");

    document.getElementById("activity-total").textContent =
        activities.length;

    activityList.replaceChildren();

    if (activities.length === 0) {

        activityEmpty.classList.remove("hidden");

        return;

    }

    activityEmpty.classList.add("hidden");


    activities.forEach(function (activity) {

        const item = document.createElement("div");

        item.className = "activity-item";

        item.innerHTML = `

            <div class="activity-icon"></div>

            <div class="activity-details">

                <h3 class="activity-title"></h3>

                <p class="activity-description"></p>

                <p class="activity-date"></p>

            </div>

        `;

        const icon = item.querySelector(".activity-icon");

        if (activity.action === "Created") {

            icon.textContent = "+";

        } else if (activity.action === "Updated") {

            icon.textContent = "✎";

        } else if (activity.action === "Deleted") {

            icon.textContent = "−";

            icon.classList.add("deleted");

        } else {

            icon.textContent = "•";

        }

        item.querySelector(".activity-title").textContent =
            activity.action + " — " + activity.module;

        item.querySelector(".activity-description").textContent =
            activity.description;

        item.querySelector(".activity-date").textContent =
            activity.admin + " • " +
            formatServiceDate(activity.createdAt);

        activityList.appendChild(item);

    });

}


// Initialize Activity Log

renderAdminActivity();


window.addEventListener("storage", function (event) {

    if (event.key === "adminActivity" || event.key === null) {

        renderAdminActivity();

    }

});





// =====================================
// WEBSITE USERS MANAGEMENT
// =====================================

function renderContactUsers() {

    const users = getStoredArray("users");

    const messages = getStoredArray("contactSubmissions");

    const list = document.getElementById("users-list");

    const search = document.getElementById("user-search")
        .value.trim().toLowerCase();


    // Update Statistics

    document.getElementById("users-total").textContent =
        users.length;

    document.getElementById("users-messages").textContent =
        messages.length;

    document.getElementById("users-returning").textContent =
        users.filter(user => user.totalMessages > 1).length;


    // Search Users

    const filteredUsers = users.filter(function (user) {

        return (user.name + " " + user.email)
            .toLowerCase()
            .includes(search);

    });


    // Clear Previous Rows

    list.replaceChildren();


    // Empty State

    document.getElementById("users-empty")
        .classList.toggle("hidden", filteredUsers.length > 0);


    // Display Users

    filteredUsers.forEach(function (user, index) {

        const row = document.createElement("tr");

        row.className =
            "border-b border-slate-200 dark:border-slate-700";


        const values = [

            index + 1,

            user.name,

            user.email,

            user.totalMessages || 0,

            user.lastContact
                ? new Date(user.lastContact).toLocaleString()
                : "—"

        ];


        values.forEach(function (value) {

            const cell = document.createElement("td");

            cell.className = "p-4";

            cell.textContent = value;

            row.appendChild(cell);

        });


        // Action Buttons

        const actions = document.createElement("td");

        actions.className = "p-4";


        // View Button

        const viewButton = document.createElement("button");

        viewButton.type = "button";

        viewButton.className = "service-view-btn";

        viewButton.textContent = "View";

        viewButton.addEventListener("click", function () {

            alert(

                "Name: " + user.name +

                "\nEmail: " + user.email +

                "\nTotal Messages: " + (user.totalMessages || 0) +

                "\nLast Contact: " +
                (user.lastContact
                    ? new Date(user.lastContact).toLocaleString()
                    : "—")

            );

        });


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "service-delete-btn ml-2";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            if (!confirm("Delete " + user.name + "?")) {

                return;

            }

            const updatedUsers = getStoredArray("users")
                .filter(item => item.id !== user.id);

            localStorage.setItem(
                "users",
                JSON.stringify(updatedUsers)
            );

            renderContactUsers();

            updateDashboardStats();

            updateQuickManagement();

        });


        actions.append(viewButton, deleteButton);

        row.appendChild(actions);

        list.appendChild(row);

    });

}


// Search Event

document.getElementById("user-search")
    .addEventListener("input", renderContactUsers);


// Initial Display

renderContactUsers();


// Automatically Update Admin Panel

window.addEventListener("storage", function (event) {

    if (
        event.key === "users" ||
        event.key === "contactSubmissions" ||
        event.key === null
    ) {

        renderContactUsers();

        updateDashboardStats();

        updateQuickManagement();

    }

});




// =====================================
// CONTACT MESSAGES MANAGEMENT
// =====================================

(function () {

    const messageList =
        document.getElementById("messages-list");

    const messageSearch =
        document.getElementById("message-search");

    const messageFilter =
        document.getElementById("message-filter");

    const messageEmpty =
        document.getElementById("messages-empty");

    const messageModal =
        document.getElementById("contact-message-modal");

    const deleteModal =
        document.getElementById("contact-delete-modal");


    let deletingMessageId = null;


    // =====================================
    // LOAD EXISTING MESSAGES
    // =====================================

    function getMessages() {

        const messages = getStoredArray("contactSubmissions");

        let changed = false;

        messages.forEach(function (message) {

            if (!message.id) {

                message.id = crypto.randomUUID();

                changed = true;

            }

            if (message.status !== "Read" &&
                message.status !== "Unread") {

                message.status = message.read === true
                    ? "Read"
                    : "Unread";

                changed = true;

            }

            const isRead = message.status === "Read";

            if (message.read !== isRead) {

                message.read = isRead;

                changed = true;

            }

        });

        if (changed) {

            localStorage.setItem(
                "contactSubmissions",
                JSON.stringify(messages)
            );

        }

        return messages;

    }


    // =====================================
    // FORMAT DATE
    // =====================================

    function formatContactDate(value) {

        if (!value) {

            return "Date unavailable";

        }

        const date = new Date(value);

        return Number.isNaN(date.getTime())
            ? "Date unavailable"
            : date.toLocaleString();

    }


    // =====================================
    // UPDATE DASHBOARD
    // =====================================

    function refreshContactDashboard() {

        updateDashboardStats();

        updateQuickManagement();

        renderRecentInquiries();

        if (typeof renderContactUsers === "function") {

            renderContactUsers();

        }

    }


    // =====================================
    // DISPLAY CONTACT MESSAGES
    // =====================================

    function renderContactMessages() {

        const messages = getMessages();


        // Update Statistics

        const readMessages = messages.filter(

            message => message.status === "Read"

        ).length;


        document.getElementById("messages-total").textContent =
            messages.length;

        document.getElementById("messages-read").textContent =
            readMessages;

        document.getElementById("messages-unread").textContent =
            messages.length - readMessages;


        // Search and Filter

        const search =
            messageSearch.value.trim().toLowerCase();

        const filter = messageFilter.value;


        const filteredMessages = messages.filter(function (message) {

            const text = [

                message.name,

                message.email,

                message.message

            ].join(" ").toLowerCase();


            const matchesSearch = text.includes(search);

            const matchesStatus =

                filter === "All" ||

                message.status === filter;


            return matchesSearch && matchesStatus;

        });


        // Clear Previous Messages

        messageList.replaceChildren();


        // Empty State

        messageEmpty.classList.toggle(

            "hidden",

            filteredMessages.length > 0

        );


        // Display Newest Messages First

        filteredMessages.slice().reverse().forEach(function (message) {

            const card = document.createElement("article");

            card.className = "message-card";


            card.innerHTML = `

                <div class="message-card-header">

                    <div class="message-avatar"></div>

                    <div class="message-sender">

                        <h3 class="message-sender-name"></h3>

                        <p class="message-sender-email"></p>

                        <p class="message-date"></p>

                    </div>

                    <span class="contact-status-badge"></span>

                </div>


                <p class="message-preview"></p>


                <div class="message-card-actions">

                    <button type="button"
                        class="service-view-btn message-view-btn">
                        View
                    </button>

                    <button type="button"
                        class="service-edit-btn message-toggle-btn">
                    </button>

                    <button type="button"
                        class="service-delete-btn message-delete-btn">
                        Delete
                    </button>

                </div>

            `;


            // Sender Information

            card.querySelector(".message-avatar").textContent =
                String(message.name || "U").charAt(0).toUpperCase();

            card.querySelector(".message-sender-name").textContent =
                message.name || "Unknown User";

            card.querySelector(".message-sender-email").textContent =
                message.email || "—";

            card.querySelector(".message-date").textContent =
                formatContactDate(message.createdAt);


            // Message Preview

            const messageText = String(message.message || "");

            card.querySelector(".message-preview").textContent =
                messageText.length > 120
                    ? messageText.slice(0, 120) + "..."
                    : messageText;


            // Status Badge

            const badge =
                card.querySelector(".contact-status-badge");

            badge.textContent = message.status;

            badge.classList.add(

                message.status === "Read"
                    ? "read"
                    : "unread"

            );


            // View Button

            card.querySelector(".message-view-btn")
                .addEventListener("click", function () {

                    openMessageModal(message.id);

                });


            // Read / Unread Button

            const toggleButton =
                card.querySelector(".message-toggle-btn");

            toggleButton.textContent =

                message.status === "Read"
                    ? "Mark Unread"
                    : "Mark Read";


            toggleButton.addEventListener("click", function () {

                changeMessageStatus(

                    message.id,

                    message.status === "Read"
                        ? "Unread"
                        : "Read"

                );

            });


            // Delete Button

            card.querySelector(".message-delete-btn")
                .addEventListener("click", function () {

                    openDeleteModal(message.id);

                });


            messageList.appendChild(card);

        });

    }


    // =====================================
    // VIEW MESSAGE MODAL
    // =====================================

    function openMessageModal(messageId) {

        const message = getMessages().find(

            item => item.id === messageId

        );

        if (!message) return;


        document.getElementById("contact-view-name").textContent =
            message.name || "—";

        document.getElementById("contact-view-email").textContent =
            message.email || "—";

        document.getElementById("contact-view-date").textContent =
            formatContactDate(message.createdAt);

        document.getElementById("contact-view-message").textContent =
            message.message || "—";


        // Automatically Mark as Read

        changeMessageStatus(messageId, "Read");


        messageModal.classList.remove("hidden");

        document.body.style.overflow = "hidden";

        document.getElementById("close-contact-modal").focus();

    }


    function closeMessageModal() {

        messageModal.classList.add("hidden");

        document.body.style.overflow = "";

    }


    // =====================================
    // READ / UNREAD STATUS
    // =====================================

    function changeMessageStatus(messageId, status) {

        const messages = getMessages();

        const message = messages.find(

            item => item.id === messageId

        );

        if (!message || message.status === status) {

            return;

        }


        message.status = status;

        message.read = status === "Read";


        localStorage.setItem(

            "contactSubmissions",

            JSON.stringify(messages)

        );


        recordContactActivity(

            status === "Read"
                ? "Marked Read"
                : "Marked Unread",

            message.name

        );


        renderContactMessages();

        refreshContactDashboard();

    }


    // =====================================
    // DELETE MESSAGE MODAL
    // =====================================

    function openDeleteModal(messageId) {

        const message = getMessages().find(

            item => item.id === messageId

        );

        if (!message) return;


        deletingMessageId = messageId;


        document.getElementById("contact-delete-name").textContent =
            message.name || "Unknown User";


        deleteModal.classList.remove("hidden");

        document.body.style.overflow = "hidden";

        document.getElementById("cancel-contact-delete").focus();

    }


    function closeDeleteModal() {

        deletingMessageId = null;

        deleteModal.classList.add("hidden");

        document.body.style.overflow = "";

    }


    // Confirm Delete

    document.getElementById("confirm-contact-delete")
        .addEventListener("click", function () {

            if (deletingMessageId === null) return;


            const messages = getMessages();


            const deletedMessage = messages.find(

                message => message.id === deletingMessageId

            );


            if (!deletedMessage) {

                closeDeleteModal();

                renderContactMessages();

                return;

            }


            const updatedMessages = messages.filter(

                message => message.id !== deletingMessageId

            );


            localStorage.setItem(

                "contactSubmissions",

                JSON.stringify(updatedMessages)

            );


            recordContactActivity(

                "Deleted",

                deletedMessage.name

            );


            closeDeleteModal();

            renderContactMessages();

            refreshContactDashboard();

        });


    // =====================================
    // ACTIVITY LOG
    // =====================================

    function recordContactActivity(action, senderName) {

        const activities = getStoredArray("adminActivity");


        activities.unshift({

            id: crypto.randomUUID(),

            action: action,

            module: "Contact Messages",

            description: action + " message from: " + senderName,

            admin: adminData
                ? adminData.name
                : "Administrator",

            createdAt: new Date().toISOString()

        });


        try {

            localStorage.setItem(

                "adminActivity",

                JSON.stringify(activities)

            );

            renderAdminActivity();

        } catch (error) {

            console.error("Unable to save activity log.", error);

        }

    }


    // =====================================
    // SEARCH AND FILTER EVENTS
    // =====================================

    messageSearch.addEventListener(

        "input",

        renderContactMessages

    );


    messageFilter.addEventListener(

        "change",

        renderContactMessages

    );


    // =====================================
    // CLOSE MODAL EVENTS
    // =====================================

    document.getElementById("close-contact-modal")
        .addEventListener("click", closeMessageModal);

    document.getElementById("cancel-contact-modal")
        .addEventListener("click", closeMessageModal);

    document.getElementById("close-contact-delete")
        .addEventListener("click", closeDeleteModal);

    document.getElementById("cancel-contact-delete")
        .addEventListener("click", closeDeleteModal);


    // Close on Outside Click

    messageModal.addEventListener("click", function (event) {

        if (event.target === messageModal) {

            closeMessageModal();

        }

    });


    deleteModal.addEventListener("click", function (event) {

        if (event.target === deleteModal) {

            closeDeleteModal();

        }

    });


    // Close on Escape Key

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;


        if (!messageModal.classList.contains("hidden")) {

            closeMessageModal();

        }


        if (!deleteModal.classList.contains("hidden")) {

            closeDeleteModal();

        }

    });


    // =====================================
    // AUTOMATIC SYNCHRONIZATION
    // =====================================

    window.addEventListener("storage", function (event) {

        if (

            event.key === "contactSubmissions" ||

            event.key === null

        ) {

            renderContactMessages();

            refreshContactDashboard();

        }

    });


    // Initial Display

    renderContactMessages();

    refreshContactDashboard();

})();





// =====================================
// CONTACT HISTORY MANAGEMENT
// =====================================

(function () {

    const historyList =
        document.getElementById("contact-history-list");

    const historySearch =
        document.getElementById("contact-history-search");

    const historyFilter =
        document.getElementById("contact-history-filter");

    const historyEmpty =
        document.getElementById("contact-history-empty");


    // =====================================
    // IMPORT OLD CONTACT RECORDS
    // =====================================

    function initializeContactHistory() {

        const history = getStoredArray("contactHistory");

        const messages = getStoredArray("contactSubmissions");

        const existingIds = new Set(

            history.map(item => item.id)

        );

        let changed = false;


        messages.forEach(function (message) {

            if (!message.id || existingIds.has(message.id)) {

                return;

            }

            history.push({

                id: message.id,

                userId: message.userId || null,

                name: message.name,

                email: message.email,

                createdAt: message.createdAt || null,

                status: "Submitted"

            });

            existingIds.add(message.id);

            changed = true;

        });


        if (changed) {

            localStorage.setItem(

                "contactHistory",

                JSON.stringify(history)

            );

        }

        return history;

    }


    // =====================================
    // DATE HELPERS
    // =====================================

    function getValidDate(value) {

        if (!value) return null;

        const date = new Date(value);

        return Number.isNaN(date.getTime())
            ? null
            : date;

    }


    function formatHistoryDate(value) {

        const date = getValidDate(value);

        if (!date) return "Unavailable";

        return date.toLocaleDateString("en-GB", {

            day: "2-digit",

            month: "short",

            year: "numeric"

        });

    }


    function formatHistoryTime(value) {

        const date = getValidDate(value);

        if (!date) return "—";

        return date.toLocaleTimeString("en-US", {

            hour: "2-digit",

            minute: "2-digit",

            hour12: true

        });

    }


    // =====================================
    // DATE FILTER
    // =====================================

    function matchesDateFilter(value, filter) {

        if (filter === "All") {

            return true;

        }

        const date = getValidDate(value);

        if (!date) return false;


        const today = new Date();

        today.setHours(0, 0, 0, 0);


        const tomorrow = new Date(today);

        tomorrow.setDate(tomorrow.getDate() + 1);


        const yesterday = new Date(today);

        yesterday.setDate(yesterday.getDate() - 1);


        const last7Days = new Date(today);

        last7Days.setDate(last7Days.getDate() - 6);


        const last30Days = new Date(today);

        last30Days.setDate(last30Days.getDate() - 29);


        if (filter === "Today") {

            return date >= today && date < tomorrow;

        }

        if (filter === "Yesterday") {

            return date >= yesterday && date < today;

        }

        if (filter === "Last7Days") {

            return date >= last7Days && date < tomorrow;

        }

        if (filter === "Last30Days") {

            return date >= last30Days && date < tomorrow;

        }

        return true;

    }


    // =====================================
    // CREATE TABLE CELL
    // =====================================

    function createHistoryCell(value) {

        const cell = document.createElement("td");

        cell.className = "p-4";

        cell.textContent = value;

        return cell;

    }


    // =====================================
    // DISPLAY CONTACT HISTORY
    // =====================================

    function renderContactHistory() {

        const history = initializeContactHistory();


        // Total Submissions

        document.getElementById("contact-history-total")
            .textContent = history.length;


        // Today's Submissions

        const todaySubmissions = history.filter(

            item => matchesDateFilter(item.createdAt, "Today")

        );

        document.getElementById("contact-history-today")
            .textContent = todaySubmissions.length;


        // Unique Users

        const uniqueUsers = new Set(

            history.map(function (item) {

                return String(item.email || "")
                    .trim()
                    .toLowerCase();

            }).filter(Boolean)

        );

        document.getElementById("contact-history-users")
            .textContent = uniqueUsers.size;


        // Search and Filter

        const search =
            historySearch.value.trim().toLowerCase();

        const filter = historyFilter.value;


        const filteredHistory = history.filter(function (item) {

            const text = [

                item.name,

                item.email

            ].join(" ").toLowerCase();


            const matchesSearch = text.includes(search);


            const matchesDate = matchesDateFilter(

                item.createdAt,

                filter

            );

            return matchesSearch && matchesDate;

        });


        // Newest Records First

        filteredHistory.sort(function (a, b) {

            const first =
                getValidDate(a.createdAt)?.getTime() || 0;

            const second =
                getValidDate(b.createdAt)?.getTime() || 0;

            return second - first;

        });


        // Clear Old Rows

        historyList.replaceChildren();


        // Empty State

        historyEmpty.classList.toggle(

            "hidden",

            filteredHistory.length > 0

        );


        historyEmpty.querySelector("h3").textContent =

            history.length === 0

                ? "No Contact History"

                : "No Matching Records";


        historyEmpty.querySelector("p").textContent =

            history.length === 0

                ? "Website submissions will appear here."

                : "Try another search or date filter.";


        // Display Records

        filteredHistory.forEach(function (item, index) {

            const row = document.createElement("tr");

            row.className = "history-row";


            // Serial Number

            row.appendChild(

                createHistoryCell(index + 1)

            );


            // User Details

            const userCell = document.createElement("td");

            userCell.className = "p-4";


            const userWrapper = document.createElement("div");

            userWrapper.className = "history-user";


            const avatar = document.createElement("div");

            avatar.className = "history-avatar";

            avatar.textContent = String(item.name || "U")
                .charAt(0)
                .toUpperCase();


            const details = document.createElement("div");


            const name = document.createElement("h3");

            name.className = "history-user-name";

            name.textContent = item.name || "Unknown User";


            const email = document.createElement("p");

            email.className = "history-user-email";

            email.textContent = item.email || "—";


            details.append(name, email);

            userWrapper.append(avatar, details);

            userCell.appendChild(userWrapper);

            row.appendChild(userCell);


            // Date

            row.appendChild(

                createHistoryCell(

                    formatHistoryDate(item.createdAt)

                )

            );


            // Time

            row.appendChild(

                createHistoryCell(

                    formatHistoryTime(item.createdAt)

                )

            );


            // Submission Status

            const statusCell = document.createElement("td");

            statusCell.className = "p-4";


            const badge = document.createElement("span");

            badge.className = "history-status";

            badge.textContent = "Submitted";


            statusCell.appendChild(badge);

            row.appendChild(statusCell);


            historyList.appendChild(row);

        });

    }


    // =====================================
    // SEARCH AND FILTER EVENTS
    // =====================================

    historySearch.addEventListener(

        "input",

        renderContactHistory

    );


    historyFilter.addEventListener(

        "change",

        renderContactHistory

    );


    // =====================================
    // AUTOMATIC SYNCHRONIZATION
    // =====================================

    window.addEventListener("storage", function (event) {

        if (

            event.key === "contactHistory" ||

            event.key === "contactSubmissions" ||

            event.key === null

        ) {

            renderContactHistory();

        }

    });


    // Refresh when browser tab becomes active

    document.addEventListener("visibilitychange", function () {

        if (!document.hidden) {

            renderContactHistory();

        }

    });


    // Initial Display

    renderContactHistory();

})();




// =====================================
// ANALYTICS MANAGEMENT
// =====================================


// Update Element Text

function setAnalyticsText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}


// Get Records Within Selected Period

function getAnalyticsPeriodRecords(records, days) {

    const startDate = new Date();

    startDate.setHours(0, 0, 0, 0);

    startDate.setDate(startDate.getDate() - days + 1);


    const endDate = new Date();

    endDate.setHours(23, 59, 59, 999);


    return records.filter(function (record) {

        if (!record.createdAt) return false;

        const date = new Date(record.createdAt);

        return date >= startDate && date <= endDate;

    });

}


// Get Contact Counts By Email

function getAnalyticsUserCounts(records) {

    const counts = new Map();

    records.forEach(function (record) {

        const email = String(record.email || "")
            .trim()
            .toLowerCase();

        if (!email) return;

        counts.set(email, (counts.get(email) || 0) + 1);

    });

    return counts;

}


// =====================================
// BAR CHART
// =====================================

function renderAnalyticsBars(containerId, records, days) {

    const container = document.getElementById(containerId);

    if (!container) return;


    const chartData = [];


    // Generate Daily Records

    for (let i = days - 1; i >= 0; i--) {

        const date = new Date();

        date.setHours(0, 0, 0, 0);

        date.setDate(date.getDate() - i);


        const nextDate = new Date(date);

        nextDate.setDate(nextDate.getDate() + 1);


        const count = records.filter(function (record) {

            if (!record.createdAt) return false;

            const recordDate = new Date(record.createdAt);

            return recordDate >= date &&
                recordDate < nextDate;

        }).length;


        chartData.push({

            label: date.toLocaleDateString("en-GB", {

                day: "numeric",

                month: "short"

            }),

            count: count

        });

    }


    const maxCount = Math.max(

        1,

        ...chartData.map(item => item.count)

    );


    container.replaceChildren();


    // Create Chart Bars

    chartData.forEach(function (item) {

        const wrapper = document.createElement("div");

        wrapper.className = "analytics-bar-item";


        const track = document.createElement("div");

        track.className = "analytics-bar-track";


        const value = document.createElement("span");

        value.className = "analytics-bar-value";

        value.textContent = item.count;


        const bar = document.createElement("div");

        bar.className = "analytics-bar";

        bar.style.height =

            (item.count / maxCount) * 155 + "px";

        bar.title = item.label + ": " +

            item.count + " submissions";


        const label = document.createElement("span");

        label.className = "analytics-bar-label";

        label.textContent = item.label;


        track.append(value, bar);

        wrapper.append(track, label);

        container.appendChild(wrapper);

    });

}


// =====================================
// DONUT CHART
// =====================================

function renderAnalyticsDonut(id, first, second, secondColor) {

    const donut = document.getElementById(id);

    if (!donut) return;


    const total = first + second;


    if (total === 0) {

        donut.style.background = "#64748b";

        return;

    }


    const percentage = (first / total) * 100;


    donut.style.background = `conic-gradient(

        #059669 0% ${percentage}%,

        ${secondColor} ${percentage}% 100%

    )`;

}


// =====================================
// DISPLAY ANALYTICS
// =====================================

function renderAnalytics() {

    const period = document.getElementById("analytics-period");

    if (!period) return;


    const days = Number(period.value) === 30 ? 30 : 7;


    // Read Actual LocalStorage Data

    const history = getStoredArray("contactHistory");

    const messages = getStoredArray("contactSubmissions");

    const services = getStoredArray("services");


    // Apply Date Filter

    const filteredHistory = getAnalyticsPeriodRecords(

        history,

        days

    );


    const filteredMessages = getAnalyticsPeriodRecords(

        messages,

        days

    );


    // Calculate Unique and Returning Users

    const userCounts = getAnalyticsUserCounts(

        filteredHistory

    );


    const returningUsers = Array.from(

        userCounts.values()

    ).filter(count => count > 1).length;


    // Calculate Services

    const publishedServices = services.filter(

        service => service.status === "Published"

    ).length;


    const draftServices = services.filter(

        service => service.status === "Draft"

    ).length;


    // Calculate Message Status

    const readMessages = filteredMessages.filter(

        message => message.status === "Read" ||

            (message.status !== "Unread" && message.read === true)

    ).length;


    const unreadMessages =

        filteredMessages.length - readMessages;


    // Update Statistics

    setAnalyticsText(

        "analytics-users",

        userCounts.size

    );


    setAnalyticsText(

        "analytics-submissions",

        filteredHistory.length

    );


    setAnalyticsText(

        "analytics-services",

        publishedServices

    );


    setAnalyticsText(

        "analytics-returning",

        returningUsers

    );


    // Update Contact Submission Chart

    renderAnalyticsBars(

        "analytics-bar-chart",

        filteredHistory,

        days

    );


    // Update Message Chart

    setAnalyticsText(

        "analytics-message-total",

        filteredMessages.length

    );

    setAnalyticsText("analytics-read", readMessages);

    setAnalyticsText("analytics-unread", unreadMessages);


    renderAnalyticsDonut(

        "analytics-message-donut",

        readMessages,

        unreadMessages,

        "#d97706"

    );


    // Update Services Chart

    setAnalyticsText(

        "analytics-service-total",

        publishedServices + draftServices

    );

    setAnalyticsText(

        "analytics-published",

        publishedServices

    );

    setAnalyticsText(

        "analytics-drafts",

        draftServices

    );


    renderAnalyticsDonut(

        "analytics-service-donut",

        publishedServices,

        draftServices,

        "#64748b"

    );

}


// =====================================
// ANALYTICS EVENTS
// =====================================

document.getElementById("analytics-period")

    .addEventListener("change", renderAnalytics);


// Refresh When Analytics Page Opens

document.querySelectorAll('[data-page="analytics"]')

    .forEach(function (button) {

        button.addEventListener("click", renderAnalytics);

    });


// Automatically Synchronize Data

window.addEventListener("storage", function (event) {

    if (

        event.key === "contactHistory" ||

        event.key === "contactSubmissions" ||

        event.key === "users" ||

        event.key === "services" ||

        event.key === null

    ) {

        renderAnalytics();

    }

});


// Initial Display

renderAnalytics();






// =====================================
// RESPONSIVE MOBILE SIDEBAR
// =====================================

(function () {

    const sidebar =
        document.getElementById("admin-sidebar");

    const menuToggle =
        document.getElementById("mobile-menu-toggle");

    const overlay =
        document.getElementById("mobile-sidebar-overlay");


    // Prevent errors if an element is missing

    if (!sidebar || !menuToggle || !overlay) {

        console.warn("Mobile sidebar elements not found.");

        return;

    }


    // Mobile Screen Breakpoint

    const mobileScreen =
        window.matchMedia("(max-width: 1023px)");


    // Open Sidebar

    function openMobileSidebar() {

        if (!mobileScreen.matches) return;

        sidebar.classList.add("is-open");

        overlay.classList.add("is-visible");

        document.body.classList.add("mobile-menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation"
        );

    }


    // Close Sidebar

    function closeMobileSidebar() {

        sidebar.classList.remove("is-open");

        overlay.classList.remove("is-visible");

        document.body.classList.remove("mobile-menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }


    // Hamburger Button

    menuToggle.addEventListener("click", function () {

        if (sidebar.classList.contains("is-open")) {

            closeMobileSidebar();

        } else {

            openMobileSidebar();

        }

    });


    // Close When Overlay Is Clicked

    overlay.addEventListener(

        "click",

        closeMobileSidebar

    );


    // Close After Selecting Any Page

    sidebar.querySelectorAll(".admin-menu")

        .forEach(function (button) {

            button.addEventListener("click", function () {

                if (mobileScreen.matches) {

                    closeMobileSidebar();

                }

            });

        });


    // Close Using Escape Key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            sidebar.classList.contains("is-open")
        ) {

            closeMobileSidebar();

            menuToggle.focus();

        }

    });


    // Reset Sidebar When Screen Size Changes

    mobileScreen.addEventListener("change", function () {

        closeMobileSidebar();

    });


    // Initial State

    closeMobileSidebar();

})();