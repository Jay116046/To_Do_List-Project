import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function Signup() {

    const [userData, setuserData] = useState();
    const navigate = useNavigate();

    const handleSignup = async () => {
        let result = await fetch("http://localhost:3200/signup", {
            method: 'Post',
            body: JSON.stringify(userData),
            headers: {
                'Content-Type': "Application/Json"
            }
        })

        result = await result.json();
        if (result.success) {
            document.cookie = result.token;
            navigate("/login");
            return
        }
        else {
            console.log("failed to add");
        }
    }

    return <>
        <div className="add-task signup">
            <h1 className="heading" >Sign-Up</h1>
            <div className="input-part">

                <span>Name:</span>
                <input type="text" onChange={(e) => { setuserData({ ...userData, name: e.target.value }) }} className="input title" placeholder="Enter name" />

                <span>Email:</span>
                <input type="text" onChange={(e) => { setuserData({ ...userData, email: e.target.value }) }} className="input title" placeholder="Enter email" />

                <span>Password:</span>
                <input type="text" onChange={(e) => { setuserData({ ...userData, password: e.target.value }) }} className="input title" placeholder="Enter password " />
            </div>
            <button onClick={handleSignup} className="btn">Sign-up</button>

            <a href="/login">login</a>

        </div>
    </>
}