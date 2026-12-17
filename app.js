const toDoList = {
   tasks: [],
   pushTask: function(title, priority) {
        let id = this.tasks.length + 1 
        this.tasks.push({title, priority, id});
    }
};

toDoList.pushTask('Fist task', 5);
toDoList.pushTask('Second task', 4);
toDoList.pushTask('There task', 4);
console.log(toDoList.tasks);

