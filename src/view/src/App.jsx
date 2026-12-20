import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./Pages/Home"
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
