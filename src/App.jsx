import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import AppFooter from "./components/AppFottor.jsx";
import AppBar from "./components/AppBar.jsx";

function App() {
  return (
    <>
      <AppBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <AppFooter />
    </>
  );
}

export default App;
