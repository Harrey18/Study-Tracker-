/* ==========================================
   progress.js
   Handles Progress, Remaining Days & Deadline
========================================== */

/**
 * Calculate Progress Percentage
 * Formula:
 * Completed Topics / Total Topics × 100
 *
 * @param {Object} subject
 * @returns {number}
 */
function calculateProgress(subject) {

    if (!subject || !Array.isArray(subject.topics)) {
        return 0;
    }

    const totalTopics = subject.topics.length;

    if (totalTopics === 0) {
        return 0;
    }

    const completedTopics = subject.topics.filter(topic => topic.completed).length;

    return Math.round((completedTopics / totalTopics) * 100);
}

/**
 * Get Completed Topics Count
 *
 * @param {Object} subject
 * @returns {number}
 */
function getCompletedTopics(subject) {

    if (!subject || !Array.isArray(subject.topics)) {
        return 0;
    }

    return subject.topics.filter(topic => topic.completed).length;
}

/**
 * Get Total Topics Count
 *
 * @param {Object} subject
 * @returns {number}
 */
function getTotalTopics(subject) {

    if (!subject || !Array.isArray(subject.topics)) {
        return 0;
    }

    return subject.topics.length;
}

/**
 * Remaining Days
 *
 * @param {String} targetDate
 * @returns {number}
 */
function getRemainingDays(targetDate) {

    const today = new Date();
    const deadline = new Date(targetDate);

    today.setHours(0, 0, 0, 0);
    deadline.setHours(0, 0, 0, 0);

    const difference = deadline - today;

    return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

/**
 * Deadline Passed?
 *
 * @param {String} targetDate
 * @returns {boolean}
 */
function isDeadlinePassed(targetDate) {

    return getRemainingDays(targetDate) < 0;
}

/**
 * Format Remaining Days Text
 *
 * @param {String} targetDate
 * @returns {string}
 */
function getRemainingDaysText(targetDate) {

    const days = getRemainingDays(targetDate);

    if (days > 1) {
        return `${days} Days Remaining`;
    }

    if (days === 1) {
        return "1 Day Remaining";
    }

    if (days === 0) {
        return "Deadline Today";
    }

    return `Deadline Passed by ${Math.abs(days)} Day${Math.abs(days) > 1 ? "s" : ""}`;
}

/**
 * Check if Subject Completed
 *
 * @param {Object} subject
 * @returns {boolean}
 */
function isSubjectCompleted(subject) {

    return (
        getTotalTopics(subject) > 0 &&
        calculateProgress(subject) === 100
    );
}

/**
 * Progress Details Object
 *
 * @param {Object} subject
 * @returns {Object}
 */
function getProgressDetails(subject) {

    return {

        totalTopics: getTotalTopics(subject),

        completedTopics: getCompletedTopics(subject),

        progress: calculateProgress(subject),

        remainingDays: getRemainingDays(subject.targetDate),

        remainingDaysText: getRemainingDaysText(subject.targetDate),

        deadlinePassed: isDeadlinePassed(subject.targetDate),

        completed: isSubjectCompleted(subject)

    };
}

/**
 * Update Progress Bar
 *
 * @param {HTMLElement} progressFill
 * @param {HTMLElement} progressText
 * @param {Object} subject
 */
function updateProgressUI(progressFill, progressText, subject) {

    if (!progressFill || !progressText) {
        return;
    }

    const progress = calculateProgress(subject);

    progressFill.style.width = `${progress}%`;

    progressText.textContent = `${progress}%`;
}