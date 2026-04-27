document.addEventListener("DOMContentLoaded", () => {
    const taskListElement = document.getElementById("task-list");
    const mainAddBtn = document.getElementById("main-add-btn");
    const sortBtn = document.getElementById("sort-btn");

    const deleteIcon = `<img src="pro/icons/Group77.svg" width="22" height="22" alt="delete">`;
    const editIcon = `<img src="pro/icons/edit1.svg" width="22" height="22" alt="edit">`;
    const addCircleIcon = `<img src="pro/icons/add1.svg" width="22" height="22" alt="add">`;

    let tasks = [];
    let isAddingNew = true; 
    let sortAscending = true;
    
    function render() {
        taskListElement.innerHTML = ""; 
    
        if (tasks.length > 0) {
            taskListElement.classList.add("has-tasks");
        } else {
            taskListElement.classList.remove("has-tasks");
        }

        for (let i = 0; i < tasks.length; i++) {
            let task = tasks[i];
            const row = document.createElement("div");
            row.className = "task-row";

            if (task.isEditing) {
                row.innerHTML = `
                    <div class="input-wrapper">
                        <input type="text" class="task-input edit-input" id="edit-input-${i}" value="${task.text}">
                        <div class="task-actions cancel-new-btn">
                            <button class="icon-btn save-edit-btn" data-index="${i}">${addCircleIcon}</button>
                            <button class="icon-btn delete-btn" data-index="${i}">${deleteIcon}</button>
                        </div>
                    </div>
                `;
            } else {
                row.innerHTML = `
                    <div class="task-info">
                        <span>${i + 1}.</span>
                        <span>${task.text}</span>
                    </div>
                    <div class="task-actions">
                        <button class="icon-btn edit-btn" data-index="${i}">${editIcon}</button>
                        <button class="icon-btn delete-btn" data-index="${i}">${deleteIcon}</button>
                    </div>
                `;
            }
            taskListElement.appendChild(row);
        }

       
        if (isAddingNew) {
            const newRow = document.createElement("div");
            newRow.className = "task-row";
            newRow.innerHTML = `
                <div class="input-wrapper">
                    <input type="text" class="task-input new-task-input" id="new-task-input">
                    <button class="icon-btn cancel-new-btn" id="clear-input-btn">${deleteIcon}</button>
                </div>
            `;
            taskListElement.appendChild(newRow);

            const newInput = document.getElementById("new-task-input");
            if (newInput) {
                newInput.focus();
                newInput.addEventListener("keypress", (e) => {
                    if (e.key === "Enter") {
                        saveNewTask(newInput.value);
                    }
                });
            }

            document.getElementById("clear-input-btn").addEventListener("click", () => {
                if (tasks.length > 0) {
                    isAddingNew = false;
                    render();
                } else {
                    newInput.value = "";
                }
            });
        }

        attachEventListeners();
    }

    function saveNewTask(text) {
        if (text.trim() === "") return;
        
        let newTaskObj = { text: text.trim(), isEditing: false };
        tasks.push(newTaskObj);
        
        isAddingNew = false; 
        render();
    }

    function attachEventListeners() {
     
        let deleteBtns = document.querySelectorAll(".delete-btn");
        for (let i = 0; i < deleteBtns.length; i++) {
            deleteBtns[i].addEventListener("click", function(e) {
                const index = e.currentTarget.getAttribute("data-index");
                tasks.splice(index, 1);
                render();
            });
        }

      
        let editBtns = document.querySelectorAll(".edit-btn");
        for (let i = 0; i < editBtns.length; i++) {
            editBtns[i].addEventListener("click", function(e) {
                const index = e.currentTarget.getAttribute("data-index");
                tasks[index].isEditing = true;
                render();
            });
        }

    
        let saveBtns = document.querySelectorAll(".save-edit-btn");
        for (let i = 0; i < saveBtns.length; i++) {
            saveBtns[i].addEventListener("click", function(e) {
                const index = e.currentTarget.getAttribute("data-index");
                saveEditedTask(index);
            });
        }
    }

    function saveEditedTask(index) {
        const input = document.getElementById(`edit-input-${index}`);
        if (input && input.value.trim() !== "") {
            tasks[index].text = input.value.trim();
        }
        tasks[index].isEditing = false;
        render();
    }

    mainAddBtn.addEventListener("click", () => {
        if (isAddingNew) {
            const val = document.getElementById("new-task-input").value;
            saveNewTask(val);
        } else {
            isAddingNew = true;
            render();
        }
    });
    
    sortBtn.addEventListener("click", () => {
        sortAscending = !sortAscending;
        
        tasks.sort((a, b) => {
            if (sortAscending) {
                return a.text.localeCompare(b.text);
            } else {
                return b.text.localeCompare(a.text);
            }
        });
        
        render();
    });
    render();
});
