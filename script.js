const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Function to add a new task
function addTask() {
    if (inputBox.value.trim() === '') {
        alert("Oops! You forgot to add a task.");
    } else {
        // Create a new list item (li)
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        // Use Font Awesome 'fa-solid fa-trash-can' for the delete button
        let span = document.createElement("span");
        span.innerHTML = '<i class="fa-solid fa-trash-can"></i>'; 
        li.appendChild(span);
    }
    inputBox.value = ""; // Clear the input field after adding
    saveData(); // Save the updated list to local storage
}

// Event listener for checking/unchecking and deleting tasks
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        // Toggle the 'checked' class on list item click
        e.target.classList.toggle("checked");
        saveData(); // Save the updated state
    } 
    // Target changed to 'SPAN' or the 'I' (icon) inside the span
    else if (e.target.closest('SPAN')) { 
        // Use closest('SPAN') to target the parent span, whether the click was on the span or the icon
        e.target.closest('SPAN').parentElement.remove();
        saveData(); // Save the updated list
    }
}, false);

// Function to save the list data to the browser's local storage
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// Function to display the data when the app is opened
function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

// Call showTask to load any previously saved tasks
showTask();