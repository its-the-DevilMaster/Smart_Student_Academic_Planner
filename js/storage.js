
function getTasks() {
    return JSON.parse(localStorage.getItem("studyflowTasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("studyflowTasks", JSON.stringify(tasks));
}