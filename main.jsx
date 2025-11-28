import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ProductList1 from "./components/ProductList1";
import StudentFeedbackForm from "./components/StudentFeedbackForm";
import DoctorApp from "./components/DoctorApp";
import WeatherForm from "./components/WeatherForm";
import WeatherCard from "./components/WeatherCard";
import App from "./components/App";
import App1 from "./components/App1";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <BrowserRouter>
    <App1 />
    </BrowserRouter>
    </StrictMode>
);
