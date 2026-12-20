import { useState } from "react"
import apiRequest from "../api/apiRequest"
import { useNavigate } from "react-router-dom"
import { quotes } from "./quotes"
import "./Auth.scss"

function Login() {
    const navigate = useNavigate()
    const [LoginData, setLoginData] = useState({ email: "", password: "" })
    const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const response = await apiRequest("http://localhost:8080/v1/auth/login", "POST", {}, LoginData)
        if (!response.success || response.status !== 200)
            return console.error("Login failed:", response.data.message)

        console.log(response.data)
        localStorage.setItem("access_token", response.data.token)
        localStorage.setItem("user", JSON.stringify(response.data.user))
        navigate("/home")
    }

    return (
        <div className="auth-page">
            <div className="auth-visual">
                <h1 className="brand">BriefNote</h1>
                <div className="auth-visual-content">
                    <blockquote className="auth-quote">
                        <p>“{quote.text}”</p>
                        <footer>— {quote.author}</footer>
                    </blockquote>
                </div>
            </div>

            <div className="auth-panel">
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2 className="auth-title">Welcome back</h2>
                    <p className="auth-subtitle">Sign in to manage your documents and notes.</p>

                    <input className="auth-input" type="text" placeholder="Enter your email" value={LoginData.email} onChange={(e) => setLoginData({ ...LoginData, email: e.target.value })} />
                    <input className="auth-input" type="password" placeholder="Enter your password" value={LoginData.password} onChange={(e) => setLoginData({ ...LoginData, password: e.target.value })} />
                    <button className="auth-btn" type="submit">Login</button>
                </form>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <button className="auth-link" onClick={() => navigate("/signup")}>Signup</button>
                </p>
            </div>
        </div>
    )
}

export default Login