import Books from "./Books/Books"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import Home from "./Home/Home"
import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <>  
    <div className="dark:bg-slate-900 dark:text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Books />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
     </Routes>
    </div>
    </>
  )
}

export default App