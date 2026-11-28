import { useState } from "react";
import { API_URL } from "../config";
import type { Task } from "../types/tasks";

function Input(props: {newInput: (task: Task) => void} ){

    const [task, setTask] = useState("");

    async function postTask() {
        try {
            const res = await fetch(`${API_URL}/tasks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name: task })
            })

            const data = await res.json();

            if(!res.ok){
                console.log(data)
                return
            }

            props.newInput(data);
            setTask("");
            
        } catch (error) {
            console.log(error)
        }
    }
    
    return(
        <>
            <div className="flex m-10">
                <input type="text" 
                className="border p-2 rounded-lg shadow-sm" placeholder="Insira uma tarefa"
                value={task}
                onChange={(e) => {setTask(e.target.value)}}/>

                <button className="submit-button border ml-3 p-2 rounded-lg shadow-sm cursor-pointer" onClick={postTask}>Enviar</button>
            </div>
        </>
    )
}

export default Input;
