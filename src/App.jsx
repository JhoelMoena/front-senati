import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import  Login  from "../pages/Login";
import  Home  from "../pages/Home";
import  Category  from "../pages/Category";
import './App.css'

function AppRoute({children}) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login"/>
  
}


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />}/>
        <Route path="/login" element={<Login/> }/>
        <Route path="/home" element={<AppRoute><Home/></AppRoute> }/>
        <Route path="/category" element={<AppRoute><Category/></AppRoute> }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
