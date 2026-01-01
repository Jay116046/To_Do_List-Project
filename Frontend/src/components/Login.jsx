import { useEffect } from "react";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function Login() {

    const [userData,setuserData] = useState();
    const navigate = useNavigate();


    useEffect(()=>{
        if(localStorage.getItem('login')){
            navigate("/");
        }
    })

    const handleLogin = async ()=>{
        let result = await fetch("http://localhost:3200/login",{
            method:'Post',
            body:JSON.stringify(userData),
            headers:{
                'Content-Type':"Application/Json"
            }
        })

        result = await result.json();
        if(result.success){
            // console.log(result);
            document.cookie = result.token;
            localStorage.setItem('login',userData.email);
            window.dispatchEvent(new Event("localStorage-change"));
            navigate("/");
        }
        else{
            alert("enter valid email or password")
        }
    }

    return <>
        <div className="add-task login">
            <h1 className="heading" >Login</h1>
            <div className="input-part">
                <span>Email:</span>
                <input type="text" onChange={(e)=>{setuserData({...userData,email:e.target.value})}} className="input title" placeholder="Enter email" />

                <span>Password:</span>
                <input type="password" onChange={(e)=>{setuserData({...userData,password:e.target.value})}} className="input title" placeholder="Enter password " />
            </div>
            <button onClick={handleLogin} className="btn">Login</button>
            <a href="/signup">Sign-up</a>
        </div>

    </>
}