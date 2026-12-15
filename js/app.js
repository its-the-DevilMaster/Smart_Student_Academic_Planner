
// STUDYFLOW GLOBAL APPLICATION SETTINGS

// Apply the saved theme on every page
function applySavedTheme() {
    const savedTheme = localStorage.getItem("studyflowTheme") || "dark";

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );
}

// Run when the page loads
applySavedTheme();
