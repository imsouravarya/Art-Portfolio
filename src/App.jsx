import React from "react";
import Home from "./Pages/Home/Home"
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Maingalary from "./Pages/Maingalary/Maingalary";

const App = ()=>{
    return(

        <div>
            <Routes>
                <Route path = "/" element = {<Home/>}/>
                <Route path = "/Gallery" element={<Maingalary/>}/>
            </Routes>
        </div>

    )
}

export default App;