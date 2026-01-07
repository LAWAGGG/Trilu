import { useParams } from "react-router-dom";
import Navbar from "../assets/Navbar";
import { useEffect, useState } from "react";
import { BASE_URL, getToken } from "../utils/utils";

export default function Board() {
    const [board, setBoard] = useState({})
    const [username, setUsn] = useState("")
    const [selectedMember, setSelectMember] = useState(null)
    const [selectedList, setSelectList] = useState(null)
    const [editName, setEditName] = useState("")

    const [selectToMove, setSelectToMove] = useState(null)
    const [selectToUpDown, setSelectToUpDown] = useState(null)

    const [name, setName] = useState("")
    const [selectToAdd, setSelectToAdd] = useState(null)
    const [selectToEditCard, setSelectEditCard] = useState(null)
    const [selectCardList, setSelectCardList] = useState(null)
    const [editTask, setEditTask] = useState("")

    const [task, setTask] = useState("")

    const [selectedAnotherList, setSelectedAnotherList] = useState(null)

    const params = useParams()

    async function fetchBoard() {
        const res = await fetch(`${BASE_URL}/board/${params.id}?token=${getToken()}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        setBoard(data)

        console.log(data)
    }

    async function handleAddMember(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/board/${params.id}/member?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                username
            })
        })
        const data = await res.json()

        if (res.ok) {
            fetchBoard()
        }

        console.log(data)
    }

    async function handleRemoveMember(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/board/${params.id}/member/${selectedMember}?token=${getToken()}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectMember(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleAddList(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/board/${params.id}/list?token=${getToken()}`, {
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
            fetchBoard()
        }

        console.log(data)
    }

    async function handleEditList(e) {
        if (e.key !== "Enter") return

        if (editName == "") {
            await handleDeleteList()
            return
        }

        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectedList}?token=${getToken()}`, {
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
            setSelectList(null)
            setEditName("")
            fetchBoard()
        }

        console.log(data)
    }

    async function handleDeleteList() {
        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectedList}?token=${getToken()}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.status == 200) {
            setSelectList(null)
            setEditName("")
            fetchBoard()
        }

        console.log(data)
    }

    async function handleMoveLeft() {
        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectToMove}/left?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectToMove(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleMoveRight() {
        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectToMove}/right?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectToMove(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleAddCard(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectToAdd}/card?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                task
            })
        })
        const data = await res.json()

        if (res.ok) {
            setSelectList(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleEditCard(e) {
        if (e.key !== "Enter") return

        if (editName == "") {
            await handleDeleteCard()
            return
        }

        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectCardList}/card/${selectToEditCard}?token=${getToken()}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                "task": editTask
            })
        })
        const data = await res.json()

        if (res.status == 200) {
            setSelectEditCard(null)
            setEditTask("")
            fetchBoard()
        }

        console.log(data)
    }

    async function handleDeleteCard() {
        const res = await fetch(`${BASE_URL}/board/${params.id}/list/${selectCardList}/card/${selectToEditCard}?token=${getToken()}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.status == 200) {
            setSelectEditCard(null)
            setEditTask("")
            fetchBoard()
        }

        console.log(data)
    }

    async function handleMoveUp(id) {
        const res = await fetch(`${BASE_URL}/card/${id}/up?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectToUpDown(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleMoveDown(id) {
        const res = await fetch(`${BASE_URL}/card/${id}/down?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectToUpDown(null)
            fetchBoard()
        }

        console.log(data)
    }

    async function handleMoveToAnotherList(e) {
        e.preventDefault()
        const res = await fetch(`${BASE_URL}/card/${selectToEditCard}/move/${selectedAnotherList}?token=${getToken()}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
        const data = await res.json()

        if (res.ok) {
            setSelectedAnotherList(null)
            setSelectEditCard(null)
            fetchBoard()
        }

        console.log(data)
    }

    useEffect(() => {
        fetchBoard()
    }, [])

    useEffect(() => {
        console.log("card id", selectToUpDown)
    }, [selectToUpDown])
    return (
        <>
            <Navbar></Navbar>
            <div class="container-fluid px-4">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div class="d-flex align-items-center">
                        <h3 class="me-4 mb-0 fw-bold border-end pe-4">{board.name}</h3>
                        <div class="d-flex align-items-center ps-2">
                            {
                                board.members?.map((item, i) => (
                                    <div key={i} onClick={() => { setSelectMember(item.id) }} class="member-initial" data-bs-toggle="modal" data-bs-target="#removeMemberModal" title={`Click to remove ${item.username}`}>{item.initial}</div>
                                ))
                            }

                            <button class="btn btn-outline-primary btn-sm rounded-pill ms-3" data-bs-toggle="modal" data-bs-target="#addMemberModal">+ Invite</button>
                        </div>
                    </div>
                    <button class="btn btn-success fw-bold shadow-sm" data-bs-toggle="modal" data-bs-target="#addListModal">+ List Baru</button>
                </div>

                <div class="board-canvas">

                    {
                        board.lists?.map((item, i) => (
                            <div key={i} class="list-container">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    {
                                        selectedList == item.id
                                            ? <input type="text" onChange={e => setEditName(e.target.value)} onKeyDown={handleEditList} class="input-edit-list" value={editName} onBlur={() => { setSelectList(null); setEditName("") }} title="Click to rename, clear to delete" />
                                            : <span onClick={() => {
                                                setSelectList(item.id)
                                                setEditName(item.name)
                                            }} className="fw-bold">{item.name}</span>
                                    }

                                    <div class="dropdown">
                                        <button onClick={() => {
                                            setSelectToMove(item.id)
                                        }} class="btn btn-sm" data-bs-toggle="dropdown">⋮</button>
                                        <ul class="dropdown-menu">
                                            <li><button onClick={() => handleMoveLeft()} class="dropdown-item">Move Left</button></li>
                                            <li><button onClick={() => handleMoveRight()} class="dropdown-item">Move Right</button></li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="card-area">
                                    {
                                        item.cards?.map((item, i) => (
                                            <div>
                                                <div onClick={() => {
                                                    setSelectEditCard(item.id)
                                                    setEditTask(item.task)
                                                    setSelectCardList(item.list_id)
                                                }} class="card-task" data-bs-toggle="modal" data-bs-target="#cardDetailModal">
                                                    <p class="mb-2">{item.task}</p>

                                                </div>
                                                <div class="d-flex justify-content-end gap-1 border-top pt-2">
                                                    <button onClick={() => { handleMoveUp(item.id) }} class="btn btn-light btn-sm py-0 px-2" title="Move Up">↑</button>
                                                    <button onClick={() => { handleMoveDown(item.id) }} class="btn btn-light btn-sm py-0 px-2" title="Move Down">↓</button>
                                                </div>
                                            </div>

                                        ))
                                    }

                                </div>
                                <button onClick={() => setSelectToAdd(item.id)} class="btn btn-sm text-secondary w-100 text-start mt-2" data-bs-toggle="modal" data-bs-target="#addCardModal">+ Tambah Kartu</button>
                            </div>
                        ))
                    }




                </div>
            </div>

            <div class="modal fade" id="addMemberModal" tabindex="-1">
                <div class="modal-dialog modal-sm modal-dialog-centered">
                    <div class="modal-content border-0 shadow">
                        <div class="modal-header border-0 pb-0"><h6 class="fw-bold mb-0">Invite Member</h6><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
                        <form onSubmit={e => handleAddMember(e)} class="modal-body">
                            <input onChange={e => setUsn(e.target.value)} type="text" class="form-control mb-3" placeholder="Enter username..." />
                            <button class="btn btn-primary w-100">Add Member</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="modal fade" id="removeMemberModal" tabindex="-1">
                <div class="modal-dialog modal-sm modal-dialog-centered">
                    <div class="modal-content border-0 shadow text-center">
                        <div class="modal-body p-4">
                            <p class="mb-4">Remove this member from board?</p>
                            <form onSubmit={e => handleRemoveMember(e)} class="d-flex gap-2">
                                <button class="btn btn-secondary w-100" data-bs-dismiss="modal">Cancel</button>
                                <button class="btn btn-danger w-100">Remove</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal fade" id="addListModal" tabindex="-1">
                <div class="modal-dialog modal-sm modal-dialog-centered">
                    <div class="modal-content border-0 shadow">
                        <div class="modal-header border-0 pb-0"><h6 class="fw-bold mb-0">New List</h6><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
                        <form onSubmit={e => handleAddList(e)} class="modal-body">
                            <input onChange={e => setName(e.target.value)} type="text" class="form-control mb-3" placeholder="List Name..." />
                            <button class="btn btn-primary w-100">Create List</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="modal fade" id="addCardModal" tabindex="-1">
                <div class="modal-dialog modal-sm modal-dialog-centered">
                    <div class="modal-content border-0 shadow">
                        <div class="modal-header border-0 pb-0"><h6 class="fw-bold mb-0">New Card</h6><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
                        <form onSubmit={(e) => handleAddCard(e)} class="modal-body">
                            <textarea onChange={e => setTask(e.target.value)} class="form-control mb-3" placeholder="Task description..." rows="3"></textarea>
                            <button class="btn btn-primary w-100">Add Card</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="modal fade" id="cardDetailModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content border-0 shadow">
                        <div class="modal-header">
                            <h6 class="modal-title fw-bold">Card Detail</h6>
                            <button onClick={() => {
                                setSelectCardList(null)
                                setEditTask("")
                                selectToEditCard("")
                            }} type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <span class="small-muted">TASK NAME (Clear & Enter to Delete)</span>
                            <input onChange={e => setEditTask(e.target.value)} onKeyUp={handleEditCard} type="text" class="form-control mb-4 fw-bold" value={editTask} />

                            <form onSubmit={(e)=>handleMoveToAnotherList(e)}>
                                <span class="small-muted">MOVE TO LIST</span>
                                <select onChange={e=>setSelectedAnotherList(e.target.value)} class="form-select mb-4">
                                    <option selected disabled>Select destination list...</option>
                                    {
                                        board.lists?.map((item, i) => (
                                            <option selected={selectCardList == item.id} value={item.id}>{item.name}</option>
                                        ))
                                    }
                                </select>

                                <div class="d-flex justify-content-between">
                                    <button class="btn btn-primary px-4 shadow-sm" data-bs-dismiss="modal">Save Changes</button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}