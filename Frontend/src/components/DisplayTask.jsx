import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function DisplayTask() {
    const [TaskData, setTaskData] = useState();
    const navigate = useNavigate();
    const [selectedTask, setselectedTask] = useState([]);

    const getData = async () => {
        let response = await fetch("http://localhost:3200/",
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            }
        );
        response = await response.json()
        // console.log(response.Taskdata);
        setTaskData(response.Taskdata);
    }

    useEffect(() => {
        getData();
    }, [])

    const handleDelete = async (id) => {
        let result = await fetch(`http://localhost:3200/delete/${id}`, { method: "delete" ,credentials:'include'});
        if (result) {
            getData();
        }
        else {
            console.log("something error");
        }
    }

    function selectAll(e) {
        // console.log(e.target.checked);
        if (e.target.checked) {
            let items = TaskData.map((item) => item._id);
            setselectedTask(items);
        }
        else {
            setselectedTask([]);
        }
    }

    function handleSingle(id) {

        if (selectedTask.includes(id)) {
            let items = selectedTask.filter(item => item != id);
            setselectedTask([items]);
        }
        else {
            setselectedTask([id, ...selectedTask]);
            // console.log(selectedTask); 
        }
    }

    const handleDeleteMultiple = async () => {
        // console.log(selectedTask);
        let result = await fetch(`http://localhost:3200/delete-multi/`, {
            method: "delete",
            body: JSON.stringify(selectedTask),
            credentials:'include',
            headers: {
                'Content-Type': "Application/Json"
            }
        });

        if (result) {
            getData();
        }
        else {
            console.log("some error")
        }
    }


    return <>
        <div className="container">
            <h1 className="heading">Task List</h1>
            <button onClick={handleDeleteMultiple} className="btn del-all"> Delete selected Task</button>
            <table border={2}>
                <tbody>
                    <tr>
                        <th className="checkbox"><input type="checkbox" onChange={selectAll} /></th>
                        <th>Sr.no</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Operation</th>
                    </tr>
                    {
                        TaskData && TaskData.map((task, idx) => (
                            <tr key={task._id}>
                                <td className="checkbox"><input type="checkbox" onChange={() => { handleSingle(task._id) }} checked={selectedTask.includes(task._id)} /></td>
                                <td>{idx + 1}</td>
                                <td>{task.title}</td>
                                <td>{task.text}</td>
                                <td className="opt">
                                    <button className="btn" onClick={() => { handleDelete(task._id) }}>Delete</button>
                                    <button className="btn" onClick={() => { navigate(`/update/${task._id}`) }}>Update</button>
                                </td>
                            </tr>

                        ))
                    }
                </tbody>

            </table>

        </div>

    </>
}

export default DisplayTask



