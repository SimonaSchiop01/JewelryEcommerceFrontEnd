import { BrowserRouter as Router , Routes,Route } from "react-router"
import Login from "./pages2/login"
import Register from "./pages2/register"
import Home from "./pages2/home"
// import Login from "./pages1/login"
// import RegisterForm from "./pages1/register"



function App() {

  return (
    
  //  <Router>
  //   <Routes>
  //     <Route path="/login" element={<Login/>}/>
  //     <Route path="/register" element={<RegisterForm/>}/>   
  //   </Routes>
  //  </Router>

  <Router>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/home" element={<Home/>}/>
    </Routes>
  </Router>
  )
}

export default App
