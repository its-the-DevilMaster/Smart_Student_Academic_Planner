
function updateDashboard() {
    const tasks = getTasks();

    // Calculate task statistics
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    // Get today's date in YYYY-MM-DD format
    const today = new Date();

    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    // Find upcoming tasks
    const upcoming = tasks.filter(
        task => !task.completed &&
                task.deadline >= todayString
    );

    // Update dashboard statistics
    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("upcomingTasks").textContent = upcoming.length;

    document.getElementById("pendingTasks").textContent = pending;

    // Display upcoming tasks
    const upcomingList = document.getElementById("upcomingTasksList");

    upcomingList.innerHTML = "";

    if (upcoming.length === 0) {
        upcomingList.textContent = "No upcoming tasks!";
    } else {
        upcoming.forEach(task => {
            const taskItem = document.createElement("div");
            taskItem.className = "task-item";

            const details = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = task.title;

            const subject = document.createElement("p");
            subject.textContent = task.subject;

            const deadline = document.createElement("p");
            deadline.textContent = "Deadline: " + task.deadline;

            details.append(title, subject, deadline);
            taskItem.appendChild(details);

            upcomingList.appendChild(taskItem);
        });
    }

    // Calculate completion percentage
    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Update progress text
    const progressText = document.getElementById("progressText");

    if (progressText) {
        progressText.textContent = progress + "%";
    }

    // Update progress circle
    const progressCircle = document.querySelector(".progress-circle");

    if (progressCircle) {
        progressCircle.style.background =
            `conic-gradient(#7657e8 ${progress}%, #252e45 ${progress}%)`;
    }
}

// Run dashboard update
updateDashboard();