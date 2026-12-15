
// LOAD SAVED PROFILE

const profileForm = document.getElementById("profileForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const themeSelect = document.getElementById("themeSelect");

const savedProfile = JSON.parse(
    localStorage.getItem("studyflowProfile")
) || {};

studentName.value = savedProfile.name || "";
studentEmail.value = savedProfile.email || "";


// SAVE PROFILE

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const profile = {
        name: studentName.value.trim(),
        email: studentEmail.value.trim()
    };

    localStorage.setItem(
        "studyflowProfile",
        JSON.stringify(profile)
    );

    alert("Profile saved successfully!");
});


// THEME SETTINGS

const savedTheme =
    localStorage.getItem("studyflowTheme") || "dark";

themeSelect.value = savedTheme;

function applyTheme(theme) {
    document.body.classList.toggle(
        "light-theme",
        theme === "light"
    );

    localStorage.setItem("studyflowTheme", theme);
}

applyTheme(savedTheme);

themeSelect.addEventListener("change", function() {
    applyTheme(themeSelect.value);
});


// EXPORT DATA

document.getElementById("exportDataBtn")
    .addEventListener("click", function() {

        const data = {
            profile: JSON.parse(
                localStorage.getItem("studyflowProfile") || "{}"
            ),
            tasks: getTasks(),
            exams: getExams(),
            schedules: getSchedules()
        };

        const file = new Blob(
            [JSON.stringify(data, null, 4)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(file);

        const link = document.createElement("a");
        link.href = url;
        link.download = "StudyFlow-Backup.json";

        link.click();

        URL.revokeObjectURL(url);
});


// CLEAR ALL DATA

document.getElementById("clearDataBtn")
    .addEventListener("click", function() {

        const confirmation = confirm(
            "Are you sure? This will permanently delete all your StudyFlow data."
        );

        if (!confirmation) return;

        localStorage.removeItem("studyflowTasks");
        localStorage.removeItem("studyflowExams");
        localStorage.removeItem("studyflowSchedules");
        localStorage.removeItem("studyflowProfile");

        alert("All StudyFlow data has been cleared.");

        window.location.href = "../index.html";
});