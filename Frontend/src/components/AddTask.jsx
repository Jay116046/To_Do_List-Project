import { useState } from "react"
import {useNavigate} from "react-router-dom";


function AddTask() {

    const [taskData,settaskData] = useState();
    const navigate = useNavigate();
    


    async function handleTaskData() {
        console.log(taskData);
        let result = await fetch("http://localhost:3200/add",{
            method:'Post',
            body:JSON.stringify(taskData),
            credentials:'include',
            headers:{
                'Content-Type':"Application/Json"
            }
        })

        result = await result.json();
        if(result){
            navigate("/");
            console.log("data successfully add");
        }
        else{
            console.log("failed to add");
        }
    }

    return <>
        <div className="add-task">
            <h1 className="heading" >Add New Task</h1>


            <div className="input-part">
                <span>Title:</span>
                <input type="text" onChange={(e)=>settaskData({...taskData,title:e.target.value})}  className="input title" placeholder="Enter task Title" />

                <span>Description:</span>
                <textarea onChange={(e)=>settaskData({...taskData,text:e.target.value})}  className="input text" id="" placeholder="Enter task description"></textarea>

            </div>
            <button className="btn" onClick={handleTaskData}>Add Task</button>
        </div>
    </>
}

export default AddTask