
const examForm = document.getElementById("examForm");
const examList = document.getElementById("examList");

let exams = getExams();
let editingExamId = null;

function displayExams() {
    examList.innerHTML = "";

    if (exams.length === 0) {
        examList.textContent = "No exams added yet.";
        return;
    }

    const sortedExams = [...exams].sort((a, b) => {
        return new Date(a.date + "T" + a.time) -
               new Date(b.date + "T" + b.time);
    });

    sortedExams.forEach(exam => {
        const examElement = document.createElement("div");
        examElement.className = "exam-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = exam.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + exam.subject;

        const date = document.createElement("p");
        date.textContent = "Date: " + exam.date;

        const time = document.createElement("p");
        time.textContent = "Time: " + exam.time;

        const countdown = document.createElement("p");
        countdown.className = "exam-countdown";
        countdown.textContent = getCountdown(exam.date, exam.time);

        details.append(name, subject, date, time, countdown);

        const actions = document.createElement("div");
        actions.className = "exam-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-exam-btn";
        editButton.addEventListener("click", () => {
            editExam(exam.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-exam-btn";
        deleteButton.addEventListener("click", () => {
            deleteExam(exam.id);
        });

        actions.append(editButton, deleteButton);
        examElement.append(details, actions);
        examList.appendChild(examElement);
    });
}

function getCountdown(date, time) {
    const examDate = new Date(date + "T" + time);
    const now = new Date();
    const difference = examDate - now;

    if (difference <= 0) {
        return "Exam completed / past";
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (days === 0) {
        return "Exam is within the next 24 hours!";
    }

    return days + " days remaining";
}

examForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const examData = {
        name: document.getElementById("examName").value.trim(),
        subject: document.getElementById("examSubject").value.trim(),
        date: document.getElementById("examDate").value,
        time: document.getElementById("examTime").value
    };

    if (!examData.name || !examData.subject ||
        !examData.date || !examData.time) {
        alert("Please fill in all required fields.");
        return;
    }

    const examDateTime = new Date(examData.date + "T" + examData.time);

    if (examDateTime <= new Date()) {
        alert("Please select a future exam date and time.");
        return;
    }

    if (editingExamId) {
        exams = exams.map(exam =>
            exam.id === editingExamId
                ? { ...exam, ...examData }
                : exam
        );
    } else {
        exams.push({
            id: Date.now().toString(),
            ...examData
        });
    }

    saveExams(exams);
    editingExamId = null;
    examForm.reset();
    examForm.querySelector("button[type='submit']").textContent =
        "Add Exam";

    displayExams();
});

function deleteExam(id) {
    exams = exams.filter(exam => exam.id !== id);

    if (editingExamId === id) {
        editingExamId = null;
        examForm.reset();
        examForm.querySelector("button[type='submit']").textContent =
            "Add Exam";
    }

    saveExams(exams);
    displayExams();
}

function editExam(id) {
    const exam = exams.find(item => item.id === id);
    if (!exam) return;

    editingExamId = id;

    document.getElementById("examName").value = exam.name;
    document.getElementById("examSubject").value = exam.subject;
    document.getElementById("examDate").value = exam.date;
    document.getElementById("examTime").value = exam.time;

    examForm.querySelector("button[type='submit']").textContent =
        "Save Changes";

    document.getElementById("examName").focus();
}

displayExams();
