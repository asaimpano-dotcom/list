const formEl = document.querySelector('form');
const todosEL = document.querySelector('.todos');
const formInput = document.querySelector('#input');
const todos = JSON .parse(localStorage.getItem("todos")) ||[{ text: 'wake up' }, { text: 'go to school' }];
console.log(todos);

formEl.addEventListener('submit', function (event) {
    event.preventDefault();
    const inputtext = formInput.value;
    if (inputtext === '') {
        alert('Please write something');
        return;
    }
    todos.push({ text: inputtext });
    localStorage.setItem('todos', JSON.stringify(todos))
    console.log(inputtext);
    formInput.value = '';
    displaytodos()
});
const displaytodos = function () {
    todosEL.innerHTML = ''
    for (const todo of todos) {
        const html = `
        <li class="todo">
                    
             <div class="di1">
                        <span class="todo__text">  ${todo.text}</span>
                        <button class="update">update</button>
                        <button class="delete">delete</button>
                    </div>

                </li>
                    `
            ;
       todosEL.insertAdjacentHTML('beforeend',html)
    }

};

displaytodos()
formInput.value=''