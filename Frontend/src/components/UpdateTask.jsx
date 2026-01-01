import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateTask(){
    const { id } = useParams();
    const [TaskData,setTaskData] = useState({});
    const navigate = useNavigate();

    const getData =async ()=>{
        let taskData = await fetch(`http://localhost:3200/update/${id}`,{
            method:'get',
            credentials:'include'
        })

        taskData = await taskData.json();
        setTaskData(taskData.result);
       
    }
   useEffect(()=>{
     getData();
   },[])


   const handleUpdate = async ()=>{
        // console.log(JSON.stringify(TaskData));
        
        let result = await fetch(`http://localhost:3200/update/${id}`,{
            method:'put',
            body:JSON.stringify(TaskData),
            credentials:'include',
            headers:{
                "Content-Type":"Application/Json"
            }
        });

        result = await result.json();
        if(result){
            navigate("/");
        }
        else{
            console.log("something error");
            
        }

   }

    return<>
    <div className="add-task">
            <h1 className="heading" >Update Task</h1>
            <div className="input-part">
                <span>Title:</span>
                <input type="text" className="input title" value={TaskData.title || ""} onChange={(e)=>setTaskData({...TaskData,title:e.target.value})} />
                <span>Description:</span>
                <textarea   className="input text" id="" value={TaskData.text || ""} onChange={(e)=>setTaskData({...TaskData,text:e.target.value})}></textarea>

            </div>
            <button className="btn" onClick={handleUpdate}>Update Task</button>
        </div>
    </>
}


export default UpdateTask