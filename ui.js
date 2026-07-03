/* ==========================================
   ui.js
   UI Rendering
========================================== */

/**
 * Cached DOM Elements
 */

const subjectsContainer = document.getElementById("subjectsContainer");

const congratsPopup = document.getElementById("congratsPopup");

const deadlinePopup = document.getElementById("deadlinePopup");

const closeCongrats = document.getElementById("closeCongrats");

const closeDeadline = document.getElementById("closeDeadline");

/* ==========================================
   Popup Functions
========================================== */

function showCongratsPopup() {

    congratsPopup.classList.remove("hidden");
}

function hideCongratsPopup() {

    congratsPopup.classList.add("hidden");
}

function showDeadlinePopup() {

    deadlinePopup.classList.remove("hidden");
}

function hideDeadlinePopup() {

    deadlinePopup.classList.add("hidden");
}

closeCongrats.addEventListener("click", hideCongratsPopup);

closeDeadline.addEventListener("click", hideDeadlinePopup);

/* ==========================================
   Empty State
========================================== */

function renderEmptyState() {

    subjectsContainer.innerHTML = `

        <div class="empty-state">

            <h3>No Subjects Added</h3>

            <p>

                Add your first study roadmap to begin.

            </p>

        </div>

    `;
}

/* ==========================================
   Create Topic HTML
========================================== */

function createTopicHTML(subjectId, topic) {

    return `

    <li class="topic-item">

        <div class="topic-left">

            <input
                type="checkbox"
                class="topic-checkbox"
                data-subject="${subjectId}"
                data-topic="${topic.id}"
                ${topic.completed ? "checked" : ""}
            >

            <span class="topic-name ${topic.completed ? "completed" : ""}">

                ${topic.title}

            </span>

        </div>

        <button
            class="delete-topic-btn"
            data-subject="${subjectId}"
            data-topic="${topic.id}"
        >

            Delete

        </button>

    </li>

    `;
}

/* ==========================================
   Create Subject Card
========================================== */

function createSubjectCard(subject) {

    const progress = calculateProgress(subject);

    const completed = getCompletedTopics(subject);

    const total = getTotalTopics(subject);

    const remainingText = getRemainingDaysText(subject.targetDate);

    const deadlinePassed = isDeadlinePassed(subject.targetDate);

    if (deadlinePassed) {

        showDeadlinePopup();
    }

    const topicsHTML = subject.topics
        .map(topic => createTopicHTML(subject.id, topic))
        .join("");

    return `

    <div class="subject-card" data-id="${subject.id}">

        <div class="subject-header">

            <h2 class="subject-title">

                ${subject.name}

            </h2>

            <div class="subject-info">

                <span class="info-chip">

                    Start:
                    ${subject.startDate}

                </span>

                <span class="info-chip">

                    Target:
                    ${subject.targetDate}

                </span>

            </div>

        </div>

        <div class="progress-section">

            <div class="progress-header">

                <span>

                    Progress

                </span>

                <span class="progress-percent">

                    ${progress}%

                </span>

            </div>

            <div class="progress-bar">

                <div
                    class="progress-fill"
                    style="width:${progress}%"
                ></div>

            </div>

        </div>

        <div class="subject-footer">

            <span class="remaining-days">

                ${remainingText}

            </span>

            <span class="deadline">

                ${completed}/${total} Topics Completed

            </span>

        </div>

        <div class="topic-input">

            <input
                type="text"
                class="topic-input-box"
                placeholder="Enter Topic..."
            >

            <button
                class="add-topic-btn"
                data-id="${subject.id}"
            >

                Add Topic

            </button>

        </div>

        <ul class="topic-list">

            ${topicsHTML}

        </ul>

    </div>

    `;
}

/* ==========================================
   Render Subjects
========================================== */

function renderSubjects(subjects = getSubjects()) {

    subjectsContainer.innerHTML = "";

    if (subjects.length === 0) {

        renderEmptyState();

        return;
    }

    subjects.forEach(subject => {

        subjectsContainer.insertAdjacentHTML(
            "beforeend",
            createSubjectCard(subject)
        );

    });

    attachTopicEvents();
}

/* ==========================================
   Search Rendering
========================================== */

function renderSearch(keyword) {

    const search = keyword.trim();

    if (search === "") {

        renderSubjects();

        return;
    }

    const filteredSubjects = searchSubjects(search);

    renderSubjects(filteredSubjects);
}

/* ==========================================
   Topic Events
========================================== */

function attachTopicEvents() {

    attachAddTopicEvents();

    attachDeleteTopicEvents();

    attachCheckboxEvents();
}

/* ==========================================
   Add Topic
========================================== */

function attachAddTopicEvents() {

    const buttons = document.querySelectorAll(".add-topic-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const subjectId = button.dataset.id;

            const parent = button.closest(".subject-card");

            const input = parent.querySelector(".topic-input-box");

            const topicName = input.value.trim();

            if (topicName === "") {

                alert("Please enter a topic.");

                input.focus();

                return;
            }

            addTopic(subjectId, topicName);

            renderSubjects();

        });

    });

}

/* ==========================================
   Delete Topic
========================================== */

function attachDeleteTopicEvents() {

    const deleteButtons = document.querySelectorAll(".delete-topic-btn");

    deleteButtons.forEach(button => {

        button.addEventListener("click", () => {

            const subjectId = button.dataset.subject;

            const topicId = button.dataset.topic;

            deleteTopic(subjectId, topicId);

            renderSubjects();

        });

    });

}

/* ==========================================
   Topic Checkbox
========================================== */

function attachCheckboxEvents() {

    const checkboxes = document.querySelectorAll(".topic-checkbox");

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            const subjectId = checkbox.dataset.subject;

            const topicId = checkbox.dataset.topic;

            toggleTopic(subjectId, topicId);

            const subject = getSubjectById(subjectId);

            if (subject && isSubjectCompleted(subject)) {

                showCongratsPopup();

            }

            renderSubjects();

        });

    });

}

/* ==========================================
   Dark Mode
========================================== */

const darkModeBtn = document.getElementById("darkModeBtn");

const THEME_KEY = "studyRoadmapTheme";

function applyTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add("dark");

        darkModeBtn.textContent = "☀️";

    } else {

        document.body.classList.remove("dark");

        darkModeBtn.textContent = "🌙";
    }
}

function loadTheme() {

    const savedTheme = localStorage.getItem(THEME_KEY) || "light";

    applyTheme(savedTheme);
}

function toggleTheme() {

    const isDark = document.body.classList.contains("dark");

    const newTheme = isDark ? "light" : "dark";

    localStorage.setItem(THEME_KEY, newTheme);

    applyTheme(newTheme);
}

darkModeBtn.addEventListener("click", toggleTheme);

/* ==========================================
   Search Subject
========================================== */

const searchInput = document.getElementById("searchSubject");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        renderSearch(this.value);

    });

}

/* ==========================================
   Utility Functions
========================================== */

function refreshUI() {

    renderSubjects();
}

function refreshFilteredUI() {

    if (!searchInput) {

        renderSubjects();

        return;
    }

    const keyword = searchInput.value.trim();

    if (keyword === "") {

        renderSubjects();

    } else {

        renderSearch(keyword);

    }
}

/* ==========================================
   Popup Background Close
========================================== */

window.addEventListener("click", function (event) {

    if (event.target === congratsPopup) {

        hideCongratsPopup();

    }

    if (event.target === deadlinePopup) {

        hideDeadlinePopup();

    }

});

/* ==========================================
   Escape Key Close
========================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        hideCongratsPopup();

        hideDeadlinePopup();

    }

});

/* ==========================================
   Deadline Check
========================================== */

function checkDeadlines() {

    const subjects = getSubjects();

    let popupShown = false;

    subjects.forEach(subject => {

        if (
            isDeadlinePassed(subject.targetDate) &&
            !isSubjectCompleted(subject) &&
            !popupShown
        ) {

            popupShown = true;

            showDeadlinePopup();

        }

    });

}

/* ==========================================
   Initial UI
========================================== */

loadTheme();

renderSubjects();

checkDeadlines();

/* ==========================================
   Helper Functions
========================================== */

/**
 * Get subject card by subject id
 */
function getSubjectCard(subjectId) {

    return document.querySelector(
        `.subject-card[data-id="${subjectId}"]`
    );
}

/**
 * Focus topic input of a subject
 */
function focusTopicInput(subjectId) {

    const card = getSubjectCard(subjectId);

    if (!card) return;

    const input = card.querySelector(".topic-input-box");

    if (input) {

        input.focus();

    }

}

/* ==========================================
   Enter Key Support
========================================== */

function attachEnterKeyEvents() {

    const inputs = document.querySelectorAll(".topic-input-box");

    inputs.forEach(input => {

        input.addEventListener("keydown", function (event) {

            if (event.key !== "Enter") {

                return;

            }

            event.preventDefault();

            const card = input.closest(".subject-card");

            const button = card.querySelector(".add-topic-btn");

            if (button) {

                button.click();

            }

        });

    });

}

const originalAttachTopicEvents = attachTopicEvents;

attachTopicEvents = function () {

    originalAttachTopicEvents();

    attachEnterKeyEvents();

};

/* ==========================================
   Refresh Helpers
========================================== */

function rerenderApplication() {

    refreshFilteredUI();

    checkDeadlines();

}

/* ==========================================
   Subject Statistics
========================================== */

function getSubjectStatistics(subject) {

    return {

        progress: calculateProgress(subject),

        completedTopics: getCompletedTopics(subject),

        totalTopics: getTotalTopics(subject),

        remainingDays: getRemainingDays(subject.targetDate),

        deadlinePassed: isDeadlinePassed(subject.targetDate)

    };

}

/* ==========================================
   Theme Refresh
========================================== */

document.addEventListener("visibilitychange", function () {

    if (!document.hidden) {

        loadTheme();

    }

});

/* ==========================================
   Initial Event Binding
========================================== */

attachEnterKeyEvents();

/* ==========================================
   Initial Refresh
========================================== */

rerenderApplication();