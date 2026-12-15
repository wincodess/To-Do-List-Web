
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

let currentFilter = "all";

// TAMBAH TUGAS
function TambahkanTugas() {
    if (inputBox.value.trim() === "") {
        alert("Anda harus menulis sesuatu!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = inputBox.value.trim();

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";

    li.appendChild(span);
    listContainer.appendChild(li);

    inputBox.value = "";

    saveData();
    updateDisplay();
}

// CHECKLIST DAN HAPUS
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
        updateDisplay();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
        updateDisplay();
    }
});

// FILTER TUGAS
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelector(".filter-btn.active")
            .classList.remove("active");

        this.classList.add("active");

        currentFilter = this.dataset.filter;
        updateDisplay();
    });
});

// MENAMPILKAN FILTER DAN PROGRESS
function updateDisplay() {
    const tasks = Array.from(listContainer.children);

    const total = tasks.length;
    const completed = tasks.filter(task =>
        task.classList.contains("checked")
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    tasks.forEach(task => {
        const isCompleted = task.classList.contains("checked");

        if (currentFilter === "all") {
            task.style.display = "block";
        }
        else if (currentFilter === "active") {
            task.style.display = isCompleted ? "none" : "block";
        }
        else if (currentFilter === "completed") {
            task.style.display = isCompleted ? "block" : "none";
        }
    });

    document.getElementById("task-count").textContent =
        total + " tugas";

    document.getElementById("progress-text").textContent =
        completed + " dari " + total + " tugas selesai";

    document.getElementById("progress-percent").textContent =
        percentage + "%";

    document.getElementById("progress-fill").style.width =
        percentage + "%";
}

// SIMPAN DATA
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// TAMPILKAN DATA
function showTask() {
    listContainer.innerHTML =
        localStorage.getItem("data") || "";

    updateDisplay();
}

// TANGGAL HARI INI
function showDate() {
    const today = new Date();

    const options = {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric"
    };

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("id-ID", options);
}

inputBox.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        TambahkanTugas();
    }
});

// JALANKAN APLIKASI
showTask();
showDate();
