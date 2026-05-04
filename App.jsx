import { Navigate, Route, Routes } from "react-router-dom";
import SelectButton from "./modules/SelectButton/SelectButton";
import { useState } from "react";
import ClientPage from "./pages/ClientsPage";
import InvoicePage from "./pages/InvoicePage";
import Todo from "./Todo";  

function App() {
  return (
    <div>
      <Todo />
    </div>
  );
}

export default App;