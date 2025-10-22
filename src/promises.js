const todolist = require('./todolist')

//Define a function that gets all the todos from the 
// todolist array declared asynchronously after 2 seconds
getAllTodos = (list) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const output = Array.isArray(list) ? list : todolist;
                resolve(output);
            } catch (err) {
                reject('Unable to fetch todos');
            }
        }, 2000);
    });
}
// Define a function to add a todo to the todolist array
createTodo = (todo) => {
   return new Promise((resolve, reject) => {
       setTimeout(() => {
           try {
               if (!todo || typeof todo !== 'object' || Array.isArray(todo)) {
                   reject('No data to be added');
                   return;
               }
               todolist.push(todo);
               resolve(todolist);
           } catch (err) {
               reject('Failed to create todo');
           }
       }, 1000);
   });
}
removeTodo = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (typeof id !== 'number' && typeof id !== 'string') {
          reject('Invalid todo id');
          return;
        }
        const initialLength = todolist.length;
        const idStr = String(id);
        for (let i = 0; i < todolist.length; i++) {
          if (String(todolist[i].id) === idStr) {
            todolist.splice(i, 1);
            break;
          }
        }
        if (todolist.length === initialLength) {
          reject('Todo not found');
          return;
        }
        resolve(todolist);
      } catch (err) {
        reject('Failed to delete todo');
      }
    }, 1000);
  });
}
module.exports ={
    createTodo,getAllTodos,removeTodo
}