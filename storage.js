/* ==========================================
   STORAGE.JS
   Handles all LocalStorage Operations
========================================== */

const STORAGE_KEY = "studyRoadmapTracker";

/**
 * Get all subjects from LocalStorage
 * @returns {Array}
 */
function getSubjects() {

    try {

        const data = localStorage.getItem(STORAGE_KEY);

        return data ? JSON.parse(data) : [];

    } catch (error) {

        console.error("Error reading LocalStorage:", error);

        return [];
    }
}

/**
 * Save complete subjects array
 * @param {Array} subjects
 */
function saveSubjects(subjects) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(subjects)
        );

    } catch (error) {

        console.error("Error saving LocalStorage:", error);
    }
}

/**
 * Create Unique ID
 * @returns {string}
 */
function generateId() {

    return (
        Date.now().toString(36) +
        Math.random().toString(36).substring(2, 9)
    );
}

/**
 * Today's Date
 * Format : YYYY-MM-DD
 */
function getTodayDate() {

    const today = new Date();

    return today.toISOString().split("T")[0];
}

/**
 * Calculate Target Date
 * @param {number} targetDays
 * @returns {string}
 */
function calculateTargetDate(targetDays) {

    const date = new Date();

    date.setDate(date.getDate() + Number(targetDays));

    return date.toISOString().split("T")[0];
}

/**
 * Add New Subject
 */
function addSubject(subjectName, targetDays) {

    const subjects = getSubjects();

    const subject = {

        id: generateId(),

        name: subjectName.trim(),

        startDate: getTodayDate(),

        targetDays: Number(targetDays),

        targetDate: calculateTargetDate(targetDays),

        topics: []
    };

    subjects.push(subject);

    saveSubjects(subjects);

    return subject;
}

/**
 * Delete Subject
 */
function deleteSubject(subjectId) {

    const updatedSubjects = getSubjects().filter(subject => {

        return subject.id !== subjectId;

    });

    saveSubjects(updatedSubjects);
}

/**
 * Update Subject
 */
function updateSubject(updatedSubject) {

    const subjects = getSubjects();

    const index = subjects.findIndex(subject => {

        return subject.id === updatedSubject.id;

    });

    if (index !== -1) {

        subjects[index] = updatedSubject;

        saveSubjects(subjects);
    }
}

/**
 * Find Subject
 */
function getSubjectById(subjectId) {

    return getSubjects().find(subject => {

        return subject.id === subjectId;

    });
}

/**
 * Add Topic
 */
function addTopic(subjectId, topicName) {

    const subject = getSubjectById(subjectId);

    if (!subject) return;

    subject.topics.push({

        id: generateId(),

        title: topicName.trim(),

        completed: false

    });

    updateSubject(subject);
}

/**
 * Delete Topic
 */
function deleteTopic(subjectId, topicId) {

    const subject = getSubjectById(subjectId);

    if (!subject) return;

    subject.topics = subject.topics.filter(topic => {

        return topic.id !== topicId;

    });

    updateSubject(subject);
}

/**
 * Toggle Topic Status
 */
function toggleTopic(subjectId, topicId) {

    const subject = getSubjectById(subjectId);

    if (!subject) return;

    subject.topics = subject.topics.map(topic => {

        if (topic.id === topicId) {

            topic.completed = !topic.completed;
        }

        return topic;

    });

    updateSubject(subject);
}

/**
 * Search Subjects
 */
function searchSubjects(keyword) {

    const search = keyword.trim().toLowerCase();

    return getSubjects().filter(subject => {

        return subject.name
            .toLowerCase()
            .includes(search);

    });
}