import Addtask from './Addtask';
import './App.css';
import Header from './Header';
import List from './List'
import { useState } from 'react';

function App() {


  const [tasks, setTasks] = useState([
        {"id": 1,
          "content" : "study",
          "status" : false
        },
        {"id": 2,
          "content" : "eat",
          "status" : false
        },
        {"id": 3,
          "content" : "sleep",
          "status" : false
        }
      ]);

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="App">
      <Header name="KARAN"/>
      <List taskList = {tasks} setTasks = {setTasks} searchTerm = {searchTerm} setSearchTerm = {setSearchTerm} />
      <Addtask taskList = {tasks} setTasks = {setTasks}/>
    </div>
  );
}

export default App;
