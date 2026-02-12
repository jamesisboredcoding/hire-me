import { Routes, Route } from "react-router-dom"

import HomeApp from './pages/home'
import SignUp from "./pages/signup"

import "./styles/main.css"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeApp />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  )
}

export default App