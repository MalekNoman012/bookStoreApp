import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

// ✅ slick css MUST be global
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <div className="dark:bg-slate-900 dark:text-white">
    <App />
  </div>  
  </BrowserRouter>  
);
