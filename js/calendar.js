
const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const selectedDateTitle = document.getElementById("selectedDateTitle");
const selectedDateTasks = document.getElementById("selectedDateTasks");

let currentDate = new Date();
let selectedDate = null;

function formatDate(year, month, day) {
    return [
        year,
        String(month + 1).padStart(2, "0"),
        String(day).padStart(2, "0")
    ].join("-");
}

function displayCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const today = new Date();
    const todayString = formatDate(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const tasks = getTasks();

    monthYear.textContent = currentDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

    calendarDays.innerHTML = "";

    // Empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("div");
        emptyDay.className = "calendar-day empty";
        calendarDays.appendChild(emptyDay);
    }

    // Create calendar dates
    for (let day = 1; day <= totalDays; day++) {
        const dateString = formatDate(year, month, day);

        const dayTasks = tasks.filter(
            task => task.deadline === dateString
        );

        const dayElement = document.createElement("div");
        dayElement.className = "calendar-day";

        if (dateString === todayString) {
            dayElement.classList.add("today");
        }

        if (dateString === selectedDate) {
            dayElement.classList.add("selected");
        }

        const number = document.createElement("div");
        number.className = "day-number";
        number.textContent = day;

        dayElement.appendChild(number);

        if (dayTasks.length > 0) {
            const indicator = document.createElement("div");
            indicator.className = "task-indicator";
            indicator.textContent = `${dayTasks.length} task(s)`;

            dayElement.appendChild(indicator);
        }

        dayElement.addEventListener("click", function() {
            selectedDate = dateString;
            displayCalendar();
            displaySelectedDateTasks(dateString);
        });

        calendarDays.appendChild(dayElement);
    }
}

function displaySelectedDateTasks(dateString) {
    const tasks = getTasks();

    const dayTasks = tasks.filter(
        task => task.deadline === dateString
    );

    selectedDateTitle.textContent =
        "Tasks for " + dateString;

    selectedDateTasks.innerHTML = "";

    if (dayTasks.length === 0) {
        selectedDateTasks.textContent = "No tasks scheduled for this date.";
        return;
    }

    dayTasks.forEach(task => {
        const taskElement = document.createElement("div");
        taskElement.className = "calendar-task";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + task.subject;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + task.priority;

        const status = document.createElement("p");
        status.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";

        taskElement.append(title, subject, priority, status);
        selectedDateTasks.appendChild(taskElement);
    });
}

document.getElementById("prevMonth").addEventListener("click", function() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    displayCalendar();
});

document.getElementById("nextMonth").addEventListener("click", function() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    displayCalendar();
});

displayCalendar();
