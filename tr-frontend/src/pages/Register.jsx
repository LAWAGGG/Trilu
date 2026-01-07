import { Link, useNavigate } from "react-router-dom";
import { BASE_URL, setToken } from "../utils/utils";
import { useEffect, useState } from "react";

export default function Register() {
    const [first_name, setFirst] = useState("")
    const [last_name, setLast] = useState("")
    const [username, setUsn] = useState("")
    const [password, setPass] = useState("")
    const navigate = useNavigate()

    async function handleRegister(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                first_name,
                last_name,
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

    useEffect(() => {
        if (getToken()) {
            navigate('/home')
        }
    })
    return (
        <>
            <div class="auth-page">
                <div class="auth-card">
                    <h3 class="text-center mb-4">Trilu</h3>

                    <form onSubmit={e => handleRegister(e)}>
                        <div class="mb-3">
                            <label class="form-label">First Name</label>
                            <input onChange={e => setFirst(e.target.value)} type="text" class="form-control" placeholder="Enter Full Name" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Last Name</label>
                            <input onChange={e => setLast(e.target.value)} type="text" class="form-control" placeholder="Enter Last name" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Username</label>
                            <input onChange={e => setUsn(e.target.value)} type="text" class="form-control" placeholder="Enter username" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Password</label>
                            <input onChange={e => setPass(e.target.value)} type="password" class="form-control" placeholder="Enter password" />
                        </div>



                        <button class="btn btn-primary w-100" >Register</button>
                    </form>

                    <hr />
                    <p class="text-center">Sudah punya akun? <Link to={'/'} >Login</Link></p>
                </div>
            </div>
        </>
    )
}