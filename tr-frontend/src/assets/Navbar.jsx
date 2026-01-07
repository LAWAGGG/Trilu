import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL, getToken, removeToken } from "../utils/utils";

export default function Navbar() {
    const navigate = useNavigate()

    async function handleLogout() {
        const res = await fetch(`${BASE_URL}/auth/logout?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if(res.ok){
            removeToken()
            navigate('/')
        }

        console.log(data)
    }

    useEffect(() => {
        if (!getToken()) {
            navigate('/')
        }
    })

    return (
        <>
              <nav className="navbar navbar-dark bg-primary mb-4">
                <div className="container">
                    <Link className="navbar-brand fw-bold" to={'/home'}>Trilu</Link>
                    <button className="nav-link text-white" onClick={() => handleLogout()}>Logout</button>
                </div>
            </nav>
        </>
    )
}