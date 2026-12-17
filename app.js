const toDoList = {
    tasks: [],
    pushTask: function(title, priority) {
        let id = this.tasks.length + 1 
        this.tasks.push({title, priority, id});
    },
    deleteTask: function(id) {
       const findTask = toDoList.tasks.findIndex(tasks => tasks.id === id);
       if (findTask != -1) {
            this.tasks.splice(findTask, 1);
       }
    },
    updateTask: function(id, title, priority) {
        const task = toDoList.tasks.find(tasks => tasks.id === id);
        if (task) {
            task.title = title;
            task.priority = priority;
        }
    }

};

toDoList.pushTask('Fist task', 5);
toDoList.pushTask('Second task', 3);
toDoList.pushTask('Three task', 2);
toDoList.pushTask('Four task', 4);
//console.log(toDoList.tasks);
toDoList.deleteTask(2);
toDoList.updateTask(1, 'update', 0);
console.log(toDoList.tasks);
