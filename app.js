const toDoList = {
    tasks: [],
    pushTask: function(title, priority) {
        let id = this.tasks.length + 1 
        this.tasks.push({title, priority, id});
    },
    updateTask: function(id, title, priority) {
        const idFind = toDoList.tasks.find(tasks => tasks.id === id);
        console.log(idFind);
        idFind.title = title;
        idFind.priority = priority;
        console.log(idFind);
    }

};

toDoList.pushTask('Fist task', 5);
toDoList.pushTask('Second task', 4);
toDoList.pushTask('There task', 4);
//console.log(toDoList.tasks);
toDoList.updateTask(1, 'Update task', 0);
//console.log(toDoList.tasks);
