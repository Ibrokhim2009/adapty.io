import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/landing/Home";
import Navbar from "./components/sections/Navbar";
import Footer from "./components/sections/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
