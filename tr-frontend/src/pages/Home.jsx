import { useEffect, useState } from "react";
import Navbar from "../assets/Navbar";
import { BASE_URL, getToken, removeToken } from "../utils/utils";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
    const [boards, setBoards] = useState([])
    const [name, setName] = useState("")
    const [isEditBoardId, setIsEditBoardId] = useState(null)
    const [editName, setEditName] = useState("")
    const navigate = useNavigate()

    async function fetchBoards() {
        const res = await fetch(`${BASE_URL}/board?token=${getToken()}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        setBoards(data.boards)

        if (res.status == 401) {
            removeToken()
            navigate('/')
        }

        console.log(data)
    }

    async function handleCreateBoard(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/board?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name
            })
        })
        const data = await res.json()

        if (res.ok) {
            fetchBoards()
        }

        console.log(data)
    }

    async function handleUpdateBoard(e) {
        if (e.key !== "Enter") return

        if(editName == ""){
            await handleDeleteBoard()
            return
        }

        const res = await fetch(`${BASE_URL}/board/${isEditBoardId}?token=${getToken()}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                "name": editName
            })
        })
        const data = await res.json()

        if (res.status == 200) {
            setIsEditBoardId(null)
            setEditName("")
            fetchBoards()
        }

        console.log(data)
    }

    async function handleDeleteBoard() {
        const res = await fetch(`${BASE_URL}/board/${isEditBoardId}?token=${getToken()}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.status == 200) {
            setIsEditBoardId(null)
            setEditName("")
            fetchBoards()
        }

        console.log(data)
    }

    useEffect(() => {
        fetchBoards()
    }, [])

    return (
        <>
            <Navbar></Navbar>
            <div class="container">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h5 class="fw-bold mb-0">My Boards</h5>
                    <button class="btn btn-success btn-sm fw-bold" data-bs-toggle="modal" data-bs-target="#addBoardModal">+ Board Baru</button>
                </div>

                <div class="row g-3">
                    {
                        boards.map((item, i) => (
                            <div key={i} class="col-md-3">
                                <div class="board-card">

                                    {
                                        isEditBoardId == item.id
                                            ? <input type="text" onChange={e => setEditName(e.target.value)} onKeyDown={handleUpdateBoard} class="edit-input-mode" value={editName} title="Klik untuk edit, kosongkan untuk hapus" />
                                            : <span onClick={() => {
                                                setIsEditBoardId(item.id)
                                                setEditName(item.name)
                                            }} className="fw-bold">{item.name}</span>
                                    }

                                    <div class="d-flex justify-content-between align-items-end">
                                        <span class="badge-member">{item.is_creator == true ? "Creator" : "Member"}</span>
                                        <Link to={`/board/${item.id}`} class="btn btn-sm btn-primary py-0 px-2">Buka</Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    }




                </div>
            </div>

            <div class="modal fade" id="addBoardModal" tabindex="-1">
                <div class="modal-dialog modal-sm modal-dialog-centered">
                    <div class="modal-content border-0 shadow">
                        <div class="modal-header border-0 pb-0">
                            <h6 class="fw-bold mb-0">Tambah Board</h6>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <form onSubmit={e => handleCreateBoard(e)} class="modal-body">
                            <input onChange={e => setName(e.target.value)} type="text" class="form-control mb-3" placeholder="Nama board..." required />
                            <button class="btn btn-primary w-100">Simpan</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}