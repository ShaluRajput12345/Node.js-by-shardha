import { useState } from 'react';
import {v4 as uuid4 } from 'uuid';

function TodoList(){
    let [todos, setTodos] = useState([{task : "Sample-task", id : uuid4()}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () =>{
        setTodos([...todos, {task : newTodo, id : uuid4()}])
        setNewTodo("")
    }

    let upadateTodoValue = (event) =>{
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        setTodos(todos.filter( (todo) => todo.id != id))
    }

    let UpperCaseOne = (id) => {
        setTodos( (todos) =>
            todos.map( (todo) => {
                if(todo.id == id){
                    return{
                        ...todo, task: todo.task.toUpperCase(),
                    };
                }else{
                    return todo;
                }
            })
        );
    };

    return(
        <div>
            <h2>You can add your daily task here.</h2>
            <input placeholder="Enter Your Task" value={newTodo} onChange={upadateTodoValue}></input>
            <br/>
            <br/>
           <button onClick={addNewTask} style={{backgroundColor: "pink"}}>Add your task</button>
           <br/>
           <br/>
           <hr />
           <h4>Task Todo</h4>
           <ul>
            {
                todos.map((todo) => {
                   return <li key={todo.id}>
                    <span> {todo.task} </span>
                    &nbsp; &nbsp;
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    <button onClick={ () => UpperCaseOne(todo.id)} >UpperCase One</button>
                   </li>
                })
            }
           </ul>


        </div>
    )
}

export default TodoList;