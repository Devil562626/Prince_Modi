/* =========================================
   TASKFLOW - UI JAVASCRIPT
========================================= */


/* =========================
   ADD TASK
========================= */

function submitTask(event) {

    event.preventDefault();

    const title =
        document.getElementById("taskTitle").value.trim();

    const description =
        document.getElementById("taskDescription").value.trim();

    const priority =
        document.getElementById("priority").value;

    const status =
        document.getElementById("status").value;

    const assignedTo =
        document.getElementById("assignedTo").value;

    const dueDate =
        document.getElementById("dueDate").value;


    if (
        title === "" ||
        description === "" ||
        priority === "" ||
        status === "" ||
        assignedTo === "" ||
        dueDate === ""
    ) {

        alert("Please fill all required fields.");

        return;
    }


    alert("Task created successfully!");

    window.location.href = "tasks.html";
}



/* =========================
   UPDATE TASK
========================= */

function updateTask(event) {

    event.preventDefault();

    alert("Task updated successfully!");

    window.location.href = "tasks.html";
}



/* =========================
   SEARCH TASKS
========================= */

function searchTasks() {

    const input =
        document.getElementById("searchInput");

    const filter =
        input.value.toLowerCase();

    const table =
        document.getElementById("taskTable");

    const rows =
        table.getElementsByTagName("tbody")[0]
        .getElementsByTagName("tr");


    for (let i = 0; i < rows.length; i++) {

        const rowText =
            rows[i].textContent.toLowerCase();


        if (rowText.includes(filter)) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }

    }

}



/* =========================
   DELETE MODAL
========================= */

let selectedTask = "";


function openDeleteModal(taskName) {

    selectedTask = taskName;

    const modal =
        document.getElementById("deleteModal");

    const taskNameElement =
        document.getElementById("deleteTaskName");


    taskNameElement.textContent =
        `"${taskName}"`;

    modal.style.display = "flex";
}



function closeDeleteModal() {

    const modal =
        document.getElementById("deleteModal");

    modal.style.display = "none";
}



function confirmDelete() {

    alert(
        `Task "${selectedTask}" deleted successfully!`
    );

    closeDeleteModal();

}



/* =========================
   CLOSE MODAL
   WHEN CLICKING OUTSIDE
========================= */

window.addEventListener("click", function(event) {

    const modal =
        document.getElementById("deleteModal");

    if (
        modal &&
        event.target === modal
    ) {

        closeDeleteModal();

    }

});