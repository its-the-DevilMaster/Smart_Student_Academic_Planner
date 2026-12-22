function applySavedTheme() {
    const savedTheme = localStorage.getItem("studyflowTheme") || "dark";

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );
}

applySavedTheme();
