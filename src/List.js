import { GiCrossMark } from 'react-icons/gi';
import './List.css'

function List (props) {

    return (
        <div className='List'>
        <input
            className='Search' placeholder='Search task' value={props.searchTerm} onChange={
                (e) => props.setSearchTerm(e.target.value)
            }>
        </input>
        <h2 className={props.taskList.length?"hidden":""}>Nothing to show</h2>
        <ul>
            {props.taskList.filter( (task) => task.content.includes(props.searchTerm)
            ).map(element => 
                <li className="listItem" key={element.id}>
                    <input className='checkBox' type='checkbox' checked={element.status} onChange={() => 
                            props.setTasks(
                                props.taskList.map(task=>{
                                    if (element.id === task.id){
                                        return {...task, status: !task.status};
                                    }
                                    else{
                                        return task;
                                    }
                                })
            )}>
                    </input>
                    <span className={element.status?"strikeThrough":""} >{element.content}</span>
                    <button className="deleteBtn" onClick={ () =>
                        props.setTasks(
                            props.taskList.filter(
                                task => task.id !== element.id
                            )
                        )
                        
                    }><GiCrossMark className='icon' /></button>
                </li>
            )}
        </ul>
        </div>
    );
}

export default List;