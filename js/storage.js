
function getTasks() {
    return JSON.parse(localStorage.getItem("studyflowTasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("studyflowTasks", JSON.stringify(tasks));
}

function getExams() {
    return JSON.parse(localStorage.getItem("studyflowExams")) || [];
}

function saveExams(exams) {
    localStorage.setItem("studyflowExams", JSON.stringify(exams));
}

function getSchedules() {
    return JSON.parse(localStorage.getItem("studyflowSchedules")) || [];
}

function saveSchedules(schedules) {
    localStorage.setItem(
        "studyflowSchedules",
        JSON.stringify(schedules)
    );
}
