import React from "react";
import ReactDOM from "react-dom/client"
import "./src/style.css";
import Header from "./src/Header";
let root=document.getElementById("root");
let reactRoot=ReactDOM.createRoot(root);
import Home from "./src/Home";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Restaurant from "./src/Restaurant";
import MenuCard from "./src/MenuHandler/MenuCard";
function App(){
    return <>

   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurant" element={<Restaurant/>}></Route>
        <Route path="/city/delhi/:id" element={<MenuCard/>}  ></Route>
      </Routes>
    </BrowserRouter>
     
    </>
}


reactRoot.render(<App></App>);