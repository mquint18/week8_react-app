import { useState } from 'react'

import './App.css'

function App() {

    const[task, setTask] = useState("");
    const[tasks, setTasks] = useState([]);

    function addTask(){

      if (task === ""){
        alert("Please enter a task");
        return;
      }
      
      setTasks([...tasks, task]);

      setTask("");

    }

    function deleteTask(index){

      const updateTasks = tasks.filter((item, i)=> i !== index);
      setTasks(updatedTasks);

    }

    return(

      <div className="todoform">
        <h1>Todo App</h1>
         <input type="text" 
         placeholder='Enter Task'
         value = {task}
         onChange={(e)=> setTask(e.target.value)}
         />

       <button className="clicky" onClick={addTask} >
       Add Task
       </button>

        <div className="tasklist">
          {
            tasks.map((item, index) => (
              <div className='task' key={index}>

                <p>{item}</p>
                <button className='clicky' onClick={()=> deleteTask(index)}> Delete</button>
              </div>
              
          
            ))
          }
        </div>

      </div>
    );

}
export default App;