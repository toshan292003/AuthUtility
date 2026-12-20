import { useState } from "react"
import apiRequest from "../api/apiRequest"
import { useNavigate } from "react-router-dom"
import { quotes } from "./quotes"
import "./Auth.scss"

function Signup() {
    const navigate = useNavigate()
    const [SignupData, setSignupData] = useState({ email: "", password: "", age: 0, name: "", userName: "" })
    const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const response = await apiRequest("http://localhost:8080/v1/auth/register", "POST", {}, SignupData)
        if (!response.success || response.status !== 200)
            return console.error("Signup failed:", response.data.message)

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
                    <h2 className="auth-title">Create account</h2>
                    <p className="auth-subtitle">Start organizing your case files in one place.</p>

                    <input className="auth-input" type="text" placeholder="Enter your email" value={SignupData.email} onChange={(e) => setSignupData({ ...SignupData, email: e.target.value })} />
                    <input className="auth-input" type="password" placeholder="Enter your password" value={SignupData.password} onChange={(e) => setSignupData({ ...SignupData, password: e.target.value })} />
                    <input className="auth-input" type="text" placeholder="Enter your name" value={SignupData.name} onChange={(e) => setSignupData({ ...SignupData, name: e.target.value })} />
                    <input className="auth-input" type="text" placeholder="Enter your username" value={SignupData.userName} onChange={(e) => setSignupData({ ...SignupData, userName: e.target.value })} />
                    <input className="auth-input" type="number" placeholder="Enter your age" value={SignupData.age} onChange={(e) => setSignupData({ ...SignupData, age: parseInt(e.target.value) })} />
                    <button className="auth-btn" type="submit">Signup</button>
                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <button className="auth-link" onClick={() => navigate("/")}>Login</button>
                </p>
            </div>
        </div>
    )
}

export default Signup