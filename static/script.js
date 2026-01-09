function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) return;

    fetch("/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: title })
    })
    .then(() => location.reload());
}

function deleteTask(id) {
    fetch(`/delete/${id}`, {
        method: "DELETE"
    })
    .then(() => location.reload());
}
