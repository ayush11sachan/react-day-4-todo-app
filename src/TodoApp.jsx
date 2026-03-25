import {useState} from 'react';

function TodoApp() {

    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    const addTask = () => {
        if (task.trim() === "") return;

        if (editIndex !== null){

            const updatedTasks = [...tasks];
            updatedTasks[editIndex].text = task;

            setTasks(updatedTasks);
            setEditIndex(null);
        } else{

            const newTask ={
                text : task,
                completed : false
            }
            setTasks([...tasks, newTask])
        }
        setTask("");
    }

    const deleteTask = (index) => {
        const updatedTask = tasks.filter((_, i) => i !== index);
        setTasks(updatedTask)
    }

    const toggleComplete = (index) => {

        const updatedTasks = [...tasks];

        updatedTasks[index].completed =!updatedTasks[index].completed;

        setTasks(updatedTasks);
    };

    const editTask = (index) => {
        setTask(tasks[index].text);
        setEditIndex(index);
    }

    const clearAll = () => {
        setTasks([]);
    }

    return(
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h2>Todo List</h2>
            <input type="text" value={task} placeholder='Enter Task' onChange={(e) => setTask(e.target.value)} />
            <button onClick = {addTask}>
                {editIndex !== null ? "Update Task" : "Add Task"}
            </button>

            <button onClick = {clearAll}> Clear All </button>

            <ul style={{listStyle:"none", padding: 0}}>
                {tasks.map((t, index) => (
                    <li 
                        key={index} 
                        style={{margin:"10px", textDecoration: t.completed ? "Line-through" : "none"}}
                    >
                        {t.text}

                        <button onClick={() => toggleComplete(index)}
                        style={{marginLeft:"10px"}}>✔</button>
                    
                        <button onClick={() => editTask(index)}
                        style={{marginLeft:"5px"}}>✏</button>

                        <button onClick={() => deleteTask(index)}
                        style={{marginLeft:"5px"}}>❌</button>
                    
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoApp;