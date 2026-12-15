
const scheduleForm = document.getElementById("scheduleForm");
const scheduleList = document.getElementById("scheduleList");

let schedules = getSchedules();
let editingSessionId = null;

function displaySchedules() {
    scheduleList.innerHTML = "";

    if (schedules.length === 0) {
        scheduleList.textContent = "No study sessions added yet.";
        return;
    }

    const sortedSchedules = [...schedules].sort((a, b) => {
        return new Date(a.date + "T" + a.startTime) -
               new Date(b.date + "T" + b.startTime);
    });

    sortedSchedules.forEach(session => {
        const sessionElement = document.createElement("div");
        sessionElement.className = "schedule-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = session.title;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + session.subject;

        const date = document.createElement("p");
        date.textContent = "Date: " + session.date;

        const time = document.createElement("p");
        time.textContent =
            "Time: " + session.startTime + " - " + session.endTime;

        const topic = document.createElement("p");
        topic.textContent = "Topics: " + (session.topic || "Not specified");

        details.append(title, subject, date, time, topic);

        const actions = document.createElement("div");
        actions.className = "schedule-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-session-btn";
        editButton.addEventListener("click", () => {
            editSession(session.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-session-btn";
        deleteButton.addEventListener("click", () => {
            deleteSession(session.id);
        });

        actions.append(editButton, deleteButton);
        sessionElement.append(details, actions);
        scheduleList.appendChild(sessionElement);
    });
}

scheduleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const sessionData = {
        title: document.getElementById("sessionTitle").value.trim(),
        subject: document.getElementById("sessionSubject").value.trim(),
        date: document.getElementById("sessionDate").value,
        startTime: document.getElementById("startTime").value,
        endTime: document.getElementById("endTime").value,
        topic: document.getElementById("sessionTopic").value.trim()
    };

    if (!sessionData.title || !sessionData.subject ||
        !sessionData.date || !sessionData.startTime ||
        !sessionData.endTime) {
        alert("Please fill in all required fields.");
        return;
    }

    if (sessionData.endTime <= sessionData.startTime) {
        alert("End time must be later than start time.");
        return;
    }

    if (editingSessionId) {
        schedules = schedules.map(session =>
            session.id === editingSessionId
                ? { ...session, ...sessionData }
                : session
        );
    } else {
        schedules.push({
            id: Date.now().toString(),
            ...sessionData
        });
    }

    saveSchedules(schedules);
    editingSessionId = null;
    scheduleForm.reset();
    scheduleForm.querySelector("button[type='submit']").textContent =
        "Add Study Session";

    displaySchedules();
});

function deleteSession(id) {
    schedules = schedules.filter(session => session.id !== id);

    if (editingSessionId === id) {
        editingSessionId = null;
        scheduleForm.reset();
        scheduleForm.querySelector("button[type='submit']").textContent =
            "Add Study Session";
    }

    saveSchedules(schedules);
    displaySchedules();
}

function editSession(id) {
    const session = schedules.find(item => item.id === id);
    if (!session) return;

    editingSessionId = id;

    document.getElementById("sessionTitle").value = session.title;
    document.getElementById("sessionSubject").value = session.subject;
    document.getElementById("sessionDate").value = session.date;
    document.getElementById("startTime").value = session.startTime;
    document.getElementById("endTime").value = session.endTime;
    document.getElementById("sessionTopic").value = session.topic || "";

    scheduleForm.querySelector("button[type='submit']").textContent =
        "Save Changes";

    document.getElementById("sessionTitle").focus();
}

displaySchedules();
