import { useEffect } from "react";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

function Navbar() {

    const [login, setlogin] = useState(localStorage.getItem('login'));
    const navigate = useNavigate();


    useEffect(() => {
        const handleStorage = () => {
            setlogin(localStorage.getItem('login'));
        }
        window.addEventListener("localStorage-change", handleStorage)

        return () => {
            window.removeEventListener("localStorage-change", handleStorage)
        }
    }, [])


    const handleLogout = () => {
        localStorage.removeItem('login');
        window.dispatchEvent(new Event("localStorage-change"));

        setTimeout(() => {
            navigate("/login")
        }, 0);
    }


    return <>
        <nav className="nav">
            <h1 className="logo">To Do List App</h1>
            <ul>
                {
                    login ?
                        <>
                            <li><a className="nav-link" href="/">List</a></li>
                            <li><a className="nav-link" href="/add">Add task</a></li>
                            <li><a className="nav-link" onClick={handleLogout}>Logout</a></li>
                        </>
                        :
                        <li><a className="nav-link" href="/login" >Login</a></li>
                }

            </ul>
        </nav>
    </>
}

export default Navbar