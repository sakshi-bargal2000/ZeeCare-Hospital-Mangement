import React,{useContext,useEffect} from "react";
import "./APP.css";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "./pages/Home";
import Appointment from "./pages/Appointment";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import {ToastContainer} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import { Context } from "./main";
import axios from "axios";
import Footer from "./components/Footer";

const App = ()=>{
    //y dekhna hai
    const { isAuthenticated, setIsAuthenticated, setUser } =
    useContext(Context);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/api/v1/user/patient/me",
          {
            withCredentials: true,
          }
        );
        setIsAuthenticated(true);
        setUser(response.data.user);
      } catch (error) {
        setIsAuthenticated(false);
        setUser({});
      }
    };
    fetchUser();
  }, [isAuthenticated]);
    return (
        <>
        <Router>
            <Navbar/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/appointment' element={<Appointment/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/Login' element={<Login/>}/>
                    
                
            </Routes>
            <Footer/>
            <ToastContainer position="top-center"/>
        </Router>
        </>
    )
}

export default App;











































// import { createBrowserRouter, RouterProvider,Outlet} from 'react-router';

// import Home from './pages/Home';



// const router = createBrowserRouter([


//     {path:"/", element: <Home/>},
  
  

// ])

// export default function app(){
//   return <RouterProvider router={router}/>
// }