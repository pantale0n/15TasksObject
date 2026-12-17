const toDoList = {
   tasks: [],
   pushTask: function(title, priority, id) {
        this.tasks.push({title, priority, id});
    }
};

toDoList.pushTask('Fist task', 5, 1);
console.log(toDoList.tasks);
toDoList.pushTask('Second task', 4, 2);
console.log(toDoList.tasks);
