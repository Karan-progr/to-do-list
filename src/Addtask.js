import { useState } from 'react';
import './Addtask.css'
import { FaPlus } from "react-icons/fa";

function Addtask (props) {
    const [newTask, setNewTask] = useState ("");
    return (
        <form className='addTaskForm'>
            <input className="Addtask" required placeholder="New task" type="text" max="100" value={newTask} onChange={(e) => { setNewTask(e.currentTarget.value)}}>

            </input>
            <button className='AddtaskBtn' type='reset'><FaPlus className='plusIcon' onClick={ (e) => {
                    e.preventDefault();
                    if(newTask.trim() === "") return;
                    props.setTasks([...props.taskList, {"id":props.taskList.length?props.taskList[props.taskList.length-1].id + 1:0, "content":newTask, "status":false}])
                    setNewTask("");
                } }/></button>
        </form>
    )
}

export default Addtask;