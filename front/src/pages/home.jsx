import React, { useEffect } from "react"
import { useNavigate } from "react-router-dom"

import "./home.css"

function HomeApp() {
    const session_token = localStorage.getItem("session")
    if (!session_token) {
        const navigator = useNavigate()
        navigator("/signup", { replace: true })
    }

    return (
        <div className="home">
            <div className="header">

            </div>
        </div>
    )
}

export default HomeApp