// ==========================================
// SMARTSCHEDULE - MAIN JAVASCRIPT
// ==========================================

// ---------- ADD ACTIVITY ----------
const addActivityButton = document.getElementById("addActivity");

if (addActivityButton) {
    addActivityButton.addEventListener("click", function () {

        const activityName = document.getElementById("activityName").value;
        const startTime = document.getElementById("startTime").value;
        const endTime = document.getElementById("endTime").value;

        if (activityName === "" || startTime === "" || endTime === "") {
            alert("Please enter activity name, start time and end time.");
            return;
        }

        const activity = document.createElement("div");
        activity.className = "added-item";

        activity.innerHTML = `
            <div>
                <strong>${activityName}</strong>
                <p>${startTime} - ${endTime}</p>
            </div>
            <button onclick="this.parentElement.remove()">Remove</button>
        `;

        document.getElementById("activityList").appendChild(activity);

        document.getElementById("activityName").value = "";
        document.getElementById("startTime").value = "";
        document.getElementById("endTime").value = "";
    });
}


// ---------- ADD GOAL ----------
const addGoalButton = document.getElementById("addGoal");

if (addGoalButton) {
    addGoalButton.addEventListener("click", function () {

        const goalName = document.getElementById("goalName").value;
        const goalTime = document.getElementById("goalTime").value;
        const priority = document.getElementById("priority").value;

        if (goalName === "") {
            alert("Please enter a goal.");
            return;
        }

        const goal = document.createElement("div");
        goal.className = "added-item";

        goal.innerHTML = `
            <div>
                <strong>${goalName}</strong>
                <p>${goalTime} minutes | Priority: ${priority}</p>
            </div>
            <button onclick="this.parentElement.remove()">Remove</button>
        `;

        document.getElementById("goalList").appendChild(goal);

        document.getElementById("goalName").value = "";
    });
}


// ---------- GENERATE SCHEDULE ----------
const generateButton = document.getElementById("generateSchedule");

if (generateButton) {

    generateButton.addEventListener("click", function () {

        const wakeTime = document.getElementById("wakeTime").value;
        const sleepTime = document.getElementById("sleepTime").value;

        const activityElements =
            document.querySelectorAll("#activityList .added-item");

        const goalElements =
            document.querySelectorAll("#goalList .added-item");


        // Check basic information
        if (wakeTime === "" || sleepTime === "") {
            alert("Please enter your wake-up and sleep time.");
            return;
        }

        if (activityElements.length === 0) {
            alert("Please add at least one fixed activity.");
            return;
        }

        if (goalElements.length === 0) {
            alert("Please add at least one goal.");
            return;
        }


        // ---------- SAVE BASIC ROUTINE ----------
        localStorage.setItem("wakeTime", wakeTime);
        localStorage.setItem("sleepTime", sleepTime);


        // ---------- SAVE ACTIVITIES ----------
        const activities = [];

        activityElements.forEach(function (item) {

            const name = item.querySelector("strong").textContent;
            const time = item.querySelector("p").textContent;

            const times = time.split(" - ");

            activities.push({
                name: name,
                startTime: times[0],
                endTime: times[1]
            });
        });

        localStorage.setItem(
            "activities",
            JSON.stringify(activities)
        );


        // ---------- SAVE GOALS ----------
        const goals = [];

        goalElements.forEach(function (item) {

            const name = item.querySelector("strong").textContent;
            const details = item.querySelector("p").textContent;

            const parts = details.split(" | ");

            const minutes = parts[0].replace(" minutes", "");
            const priority = parts[1].replace("Priority: ", "");

            goals.push({
                name: name,
                minutes: parseInt(minutes),
                priority: priority
            });
        });

        localStorage.setItem(
            "goals",
            JSON.stringify(goals)
        );


        // ---------- SAVE REMINDER ----------
        const reminderEnabled =
            document.getElementById("enableReminder")?.checked || false;

        const reminderTime =
            document.getElementById("reminderTime")?.value || "5";

        localStorage.setItem(
            "reminderEnabled",
            reminderEnabled
        );

        localStorage.setItem(
            "reminderTime",
            reminderTime
        );


        // ---------- SUCCESS ----------
        alert("Your routine has been saved successfully!");


        // ---------- OPEN SCHEDULE PAGE ----------
        window.location.href = "schedule.html";

    });
}