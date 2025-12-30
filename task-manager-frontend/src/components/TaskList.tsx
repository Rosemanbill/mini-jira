import React, { useState,useEffect } from "react";
import { getTasks,createTask,deleteTask,completeTask } from "../api/tasks.api.ts";
import { Task } from "../types/task.ts";

const TaskList = () => {
    const [task, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState<string>('');

    const loadTask = async(): Promise<void> => {
        const data = await getTasks();
        setTasks(data);
         console.log(data);
    }
    useEffect(()=>{
        loadTask();
    },[]);
    const handleAdd = async(): Promise<void> => {
        if(!title.trim()) return;
        await createTask(title);
        setTitle('');
        loadTask();
    }
    return(
        <div>
            <h2>Task Manager</h2>
            <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            />
            <button onClick={handleAdd}>Add</button>
  
            <ul>
                {task.map((task)=>(
                    <li key = {task._id}>
                        {task.title}
                        {!task.completed && (
                            <button onClick={()=>{completeTask(task._id)}}>Done</button>
                        )}
                          <button onClick={() => deleteTask(task._id)}>
                            Delete
                          </button>
                    </li>
                ))}
            </ul>
        </div>
    )

}

export default TaskList;