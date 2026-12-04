
// ===============================
// GREETING AND CLOCK
// ===============================

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("id-ID");

    document.getElementById("date").textContent =
        now.toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    const hour = now.getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 18) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    document.getElementById("greeting").textContent = greeting;
}

updateClock();
setInterval(updateClock, 1000);


// ===============================
// CUSTOM NAME
// ===============================

const nameInput = document.getElementById("nameInput");
const displayName = document.getElementById("displayName");

displayName.textContent =
    localStorage.getItem("username") || "Student";

document.getElementById("saveName").onclick = function () {
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("username", name);
    displayName.textContent = name;
    nameInput.value = "";
};


// ===============================
// DARK MODE
// ===============================

const themeButton = document.getElementById("themeButton");

function updateThemeButton() {
    themeButton.textContent =
        document.body.classList.contains("dark")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

updateThemeButton();

themeButton.onclick = function () {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("theme", theme);
    updateThemeButton();
};


// ===============================
// FOCUS TIMER
// ===============================

let time = 25 * 60;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");

function showTimer() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

document.getElementById("startButton").onclick = function () {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {
        if (time > 0) {
            time--;
            showTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Focus session completed!");
        }
    }, 1000);
};

document.getElementById("stopButton").onclick = function () {
    clearInterval(timerInterval);
    timerInterval = null;
};

document.getElementById("resetButton").onclick = function () {
    clearInterval(timerInterval);
    timerInterval = null;
    time = 25 * 60;
    showTimer();
};

showTimer();


// ===============================
// TO DO LIST
// ===============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.done) {
            span.classList.add("done");
        }

        const doneButton = document.createElement("button");
        doneButton.textContent = task.done ? "Undo" : "Done";

        doneButton.onclick = function () {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
        };

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            const newText = prompt("Edit task:", task.text);

            if (newText && newText.trim() !== "") {
                const cleanText = newText.trim();

                const duplicate = tasks.some(function (item, i) {
                    return i !== index &&
                        item.text.toLowerCase() === cleanText.toLowerCase();
                });

                if (duplicate) {
                    alert("Task already exists!");
                    return;
                }

                tasks[index].text = cleanText;
                saveTasks();
                renderTasks();
            }
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.append(span, doneButton, editButton, deleteButton);
        taskList.appendChild(li);
    });
}

document.getElementById("addTask").onclick = function () {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const duplicate = tasks.some(function (task) {
        return task.text.toLowerCase() === text.toLowerCase();
    });

    if (duplicate) {
        alert("Task already exists!");
        return;
    }

    tasks.push({
        text: text,
        done: false
    });

    saveTasks();
    renderTasks();
    input.value = "";
};

renderTasks();


// ===============================
// QUICK LINKS
// ===============================

let links = JSON.parse(localStorage.getItem("links")) || [];

function saveLinks() {
    localStorage.setItem("links", JSON.stringify(links));
}

function renderLinks() {
    const linkList = document.getElementById("linkList");
    linkList.innerHTML = "";

    links.forEach(function (link, index) {
        const li = document.createElement("li");

        const anchor = document.createElement("a");
        anchor.textContent = link.name;
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            links.splice(index, 1);
            saveLinks();
            renderLinks();
        };

        li.append(anchor, deleteButton);
        linkList.appendChild(li);
    });
}

document.getElementById("addLink").onclick = function () {
    const name = document.getElementById("linkName").value.trim();
    const urlInput = document.getElementById("linkUrl");

    let url;

    try {
        url = new URL(urlInput.value.trim());
    } catch {
        alert("Please enter a valid website URL!");
        return;
    }

    if (name === "" || !["http:", "https:"].includes(url.protocol)) {
        alert("Enter a name and a valid HTTP or HTTPS link!");
        return;
    }

    links.push({
        name: name,
        url: url.href
    });

    saveLinks();
    renderLinks();

    document.getElementById("linkName").value = "";
    urlInput.value = "";
};

renderLinks();
