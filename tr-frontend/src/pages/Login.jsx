import { Link, useNavigate } from "react-router-dom";
import { BASE_URL, getToken, setToken } from "../utils/utils";
import { useEffect, useState } from "react";

export default function Login() {
    const [username, setUsn] = useState("")
    const [password, setPass] = useState("")
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        })
        const data = await res.json()

        if (res.ok) {
            setToken(data.token)
            navigate('/home')
        }

        console.log(data)
    }

    useEffect(()=>{
        if(getToken()){
            navigate('/home')
        }
    })
    return (
        <>
            <div class="auth-page">
                <div class="auth-card">
                    <h3 class="text-center mb-4">Trilu</h3>

                    <form onSubmit={e => handleLogin(e)}>
                        <div class="mb-3">
                            <label class="form-label">Username</label>
                            <input onChange={e => setUsn(e.target.value)} type="text" class="form-control" placeholder="Enter username" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Password</label>
                            <input onChange={e => setPass(e.target.value)} type="password" class="form-control" placeholder="Enter password" />
                        </div>

                        <button class="btn btn-primary w-100" >Login</button>
                    </form>

                    <hr />
                    <p class="text-center">Belum punya akun? <Link to={'/register'} >Register</Link></p>
                </div>
            </div>
        </>
    )
}