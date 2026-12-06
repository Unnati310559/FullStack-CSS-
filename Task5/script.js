


const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");

const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");

const filterBar = document.getElementById("filter-bar");
const themeToggle = document.getElementById("theme-toggle");
const clearCompletedBtn = document.getElementById("clear-completed");






let tasks = [];

try {
    const savedTasks = localStorage.getItem("focusboard_tasks");
    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    tasks = Array.isArray(parsedTasks) ? parsedTasks : [];
} catch (error) {
    console.error("Unable to load saved tasks:", error);
    tasks = [];
}



let currentFilter = "all";



function saveTasks() {
    localStorage.setItem(
        "focusboard_tasks",
        JSON.stringify(tasks)
    );
}




taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const taskText = taskInput.value.trim();
    const priority = prioritySelect.value;

  
    if (taskText === "") {
        return;
    }

  

    const newTask = {
        id: Date.now(),
        text: taskText,
        priority: priority,
        completed: false
    };

   

    tasks.push(newTask);

   

    saveTasks();
    renderTasks();

  

    taskForm.reset();

    prioritySelect.value = "medium";

    taskInput.focus();

});



function renderTasks() {

   

    taskList.replaceChildren();

    

    let filteredTasks = tasks.filter(function (task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });




    filteredTasks.forEach(function (task) {

       

        const li = document.createElement("li");

        li.classList.add(
            "task-item",
            `priority-${task.priority}`
        );

        if (task.completed) {
            li.classList.add("completed");
        }



        const content = document.createElement("div");

        content.classList.add("task-content");


       

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");

        checkbox.checked = task.completed;



        checkbox.addEventListener("change", function () {

            tasks = tasks.map(function (t) {

                if (t.id === task.id) {
                    return {
                        ...t,
                        completed: checkbox.checked
                    };
                }

                return t;

            });

            saveTasks();
            renderTasks();

        });



        const taskText = document.createElement("span");

        taskText.classList.add("task-text");

     

        taskText.textContent = task.text;


   

        taskText.addEventListener("dblclick", function () {

            editTask(task);

        });



        const badge = document.createElement("span");

        badge.classList.add(
            "priority-badge",
            task.priority
        );

        badge.textContent = task.priority;


       

        const deleteBtn = document.createElement("button");

        deleteBtn.classList.add("delete-btn");

        deleteBtn.type = "button";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", "Delete task");


      

        deleteBtn.addEventListener("click", function () {

            tasks = tasks.filter(function (t) {
                return t.id !== task.id;
            });

            saveTasks();
            renderTasks();

        });


  

        content.appendChild(checkbox);
        content.appendChild(taskText);

        li.appendChild(content);
        li.appendChild(badge);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });



    updateCounter();

}



function updateCounter() {

    const remainingTasks = tasks.filter(function (task) {
        return !task.completed;
    }).length;

    taskCounter.textContent =
        `${remainingTasks} ${remainingTasks === 1 ? "task" : "tasks"} remaining`;

}



filterBar.addEventListener("click", function (e) {

    const clickedButton = e.target.closest(".filter-btn");

    if (!clickedButton) {
        return;
    }

    

    currentFilter = clickedButton.dataset.filter;


    document.querySelectorAll(".filter-btn").forEach(function (btn) {

        btn.classList.remove("active");

    });

    clickedButton.classList.add("active");


    renderTasks();

});




const savedTheme = localStorage.getItem("focusboard_theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

} else if (savedTheme === "light") {

    document.body.classList.remove("dark-theme");

}



function updateThemeButton() {

    if (document.body.classList.contains("dark-theme")) {

        themeToggle.textContent = "☀ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}

updateThemeButton();




themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    const currentTheme =
        document.body.classList.contains("dark-theme")
            ? "dark"
            : "light";


    localStorage.setItem("focusboard_theme", currentTheme);

    updateThemeButton();

});




function editTask(task) {

    const taskItem = Array.from(taskList.children).find(function (li) {

        const text = li.querySelector(".task-text");

        return text && text.textContent === task.text &&
               li.querySelector(".task-checkbox") !== null;

    });


    const taskTextElement = taskItem?.querySelector(".task-text");

    if (!taskTextElement) {
        return;
    }


    const editInput = document.createElement("input");

    editInput.type = "text";
    editInput.classList.add("edit-input");

    editInput.value = task.text;

    

    taskTextElement.replaceWith(editInput);

    editInput.focus();
    editInput.select();


    

    function saveEdit() {

        const newText = editInput.value.trim();

        if (newText !== "") {

            tasks = tasks.map(function (t) {

                if (t.id === task.id) {
                    return {
                        ...t,
                        text: newText
                    };
                }

                return t;

            });

            saveTasks();

        }

        renderTasks();

    }


   

    function cancelEdit() {

        editInput.removeEventListener("blur", saveEdit);

        renderTasks();

    }




    editInput.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {

            editInput.blur();

        }

        if (e.key === "Escape") {

            cancelEdit();

        }

    });


   

    editInput.addEventListener("blur", saveEdit);

}



clearCompletedBtn.addEventListener("click", function () {

    tasks = tasks.filter(function (task) {

        return !task.completed;

    });

    saveTasks();
    renderTasks();

});




renderTasks();
