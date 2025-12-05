import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Payment from "./components/Payment";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <BrowserRouter>
 

  
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/Payment" element={<Payment />} />

    </Routes>
 
  </BrowserRouter>

);
