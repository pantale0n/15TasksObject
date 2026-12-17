const toDoList = {
    tasks: [],
    count: 0,
    pushTask: function(title, priority) {
        this.count += 1;
        let id = this.count;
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
    },
    sortTask: function() {
       this.tasks.sort((a, b) => a.priority - b.priority)
    }

};

toDoList.pushTask('Fist task', 5);
toDoList.pushTask('Second task', 3);
toDoList.pushTask('Three task', 2);
toDoList.pushTask('Four task', 4);
toDoList.deleteTask(2);
toDoList.pushTask('Five task', 8);
toDoList.pushTask('Sex task', 7);
toDoList.updateTask(1, 'update', 0);
toDoList.sortTask();
console.log(toDoList.tasks);
