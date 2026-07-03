/* ==========================================
   script.js
   Main Application Controller
========================================== */

const subjectNameInput = document.getElementById("subjectName");
const targetDaysInput = document.getElementById("targetDays");
const addSubjectBtn = document.getElementById("addSubjectBtn");

/* ==========================================
   Validation
========================================== */

function validateSubjectForm() {

    const subjectName = subjectNameInput.value.trim();
    const targetDays = targetDaysInput.value.trim();

    if (subjectName === "") {

        alert("Please enter a subject name.");

        subjectNameInput.focus();

        return false;
    }

    if (targetDays === "") {

        alert("Please enter target days.");

        targetDaysInput.focus();

        return false;
    }

    if (isNaN(targetDays) || Number(targetDays) <= 0) {

        alert("Target days must be greater than 0.");

        targetDaysInput.focus();

        return false;
    }

    return true;
}

/* ==========================================
   Clear Form
========================================== */

function clearSubjectForm() {

    subjectNameInput.value = "";

    targetDaysInput.value = "";

    subjectNameInput.focus();
}

/* ==========================================
   Add Subject
========================================== */

function handleAddSubject() {

    if (!validateSubjectForm()) {

        return;
    }

    const subjectName = subjectNameInput.value.trim();

    const targetDays = Number(targetDaysInput.value);

    addSubject(subjectName, targetDays);

    clearSubjectForm();

    if (typeof rerenderApplication === "function") {

        rerenderApplication();

    } else {

        renderSubjects();

    }

}

/* ==========================================
   Button Event
========================================== */

addSubjectBtn.addEventListener("click", handleAddSubject);

/* ==========================================
   Enter Key Support
========================================== */

subjectNameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        handleAddSubject();

    }

});

targetDaysInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        handleAddSubject();

    }

});

/* ==========================================
   Prevent Invalid Number
========================================== */

targetDaysInput.addEventListener("input", function () {

    if (this.value < 1 && this.value !== "") {

        this.value = 1;

    }

});

/* ==========================================
   Auto Load
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    loadTheme();

    renderSubjects();

    checkDeadlines();

});