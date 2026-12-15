
const tasks = getTasks();
const exams = getExams();
const schedules = getSchedules();

// SUMMARY STATISTICS

const totalTasks = tasks.length;

const completedTasks = tasks.filter(
    task => task.completed
).length;

const completion = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

const upcomingExams = exams.filter(exam => {
    return new Date(exam.date + "T" + exam.time) > new Date();
}).length;

document.getElementById("analyticsTotalTasks").textContent =
    totalTasks;

document.getElementById("completionRate").textContent =
    completion + "%";

document.getElementById("analyticsTotalSessions").textContent =
    schedules.length;

document.getElementById("analyticsUpcomingExams").textContent =
    upcomingExams;


// CHART 1: TASK COMPLETION

const pendingTasks = totalTasks - completedTasks;

new Chart(document.getElementById("taskChart"), {
    type: "doughnut",
    data: {
        labels: ["Completed", "Pending"],
        datasets: [{
            data: [completedTasks, pendingTasks],
            backgroundColor: ["#7657e8", "#303b55"],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: "#ffffff"
                }
            }
        }
    }
});


// CHART 2: SUBJECT-WISE TASKS

const subjectCounts = {};

tasks.forEach(task => {
    const subject = task.subject || "Other";

    subjectCounts[subject] =
        (subjectCounts[subject] || 0) + 1;
});

new Chart(document.getElementById("subjectChart"), {
    type: "bar",
    data: {
        labels: Object.keys(subjectCounts),
        datasets: [{
            label: "Number of Tasks",
            data: Object.values(subjectCounts),
            backgroundColor: "#7657e8",
            borderRadius: 6
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                ticks: { color: "#ffffff" }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: "#ffffff",
                    precision: 0
                }
            }
        },
        plugins: {
            legend: {
                labels: { color: "#ffffff" }
            }
        }
    }
});


// CHART 3: STUDY HOURS ANALYSIS

const weeklyHours = [0, 0, 0, 0, 0, 0, 0];

schedules.forEach(session => {
    const sessionDate = new Date(
        session.date + "T00:00:00"
    );

    const [startHour, startMinute] =
        session.startTime.split(":").map(Number);

    const [endHour, endMinute] =
        session.endTime.split(":").map(Number);

    const minutes =
        (endHour * 60 + endMinute) -
        (startHour * 60 + startMinute);

    if (minutes <= 0) return;

    const dayIndex = sessionDate.getDay();

    // Monday = 0, Sunday = 6
    const mondayIndex = (dayIndex + 6) % 7;

    weeklyHours[mondayIndex] += minutes / 60;
});

new Chart(document.getElementById("studyHoursChart"), {
    type: "bar",
    data: {
        labels: [
            "Mon", "Tue", "Wed", "Thu",
            "Fri", "Sat", "Sun"
        ],
        datasets: [{
            label: "Study Hours",
            data: weeklyHours.map(
                hours => Number(hours.toFixed(2))
            ),
            backgroundColor: "#4d8bff",
            borderRadius: 6
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                ticks: { color: "#ffffff" }
            },
            y: {
                beginAtZero: true,
                ticks: { color: "#ffffff" }
            }
        },
        plugins: {
            legend: {
                labels: { color: "#ffffff" }
            }
        }
    }
});


// EXAM OVERVIEW

const examOverview = document.getElementById("examOverview");

if (exams.length === 0) {
    examOverview.textContent = "No examination data available.";
} else {
    const sortedExams = [...exams].sort((a, b) => {
        return new Date(a.date + "T" + a.time) -
               new Date(b.date + "T" + b.time);
    });

    examOverview.innerHTML = "";

    sortedExams.forEach(exam => {
        const item = document.createElement("div");
        item.className = "analytics-stat";

        const name = document.createElement("strong");
        name.textContent = exam.name;

        const details = document.createElement("p");
        details.textContent =
            exam.subject + " | " + exam.date + " | " + exam.time;

        item.append(name, details);
        examOverview.appendChild(item);
    });
}