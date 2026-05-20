import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import "./App.css";



function App() {
  return (
    <BrowserRouter>

      <div>

        {/* HEADER */}
        <header className="main-header">

          <div className="header-overlay">

            <h1>Employee Management System</h1>

            <p className="subtitle">
              Your Gateway to Employee Organization
            </p>

          </div>

        </header>

        {/* NAVBAR */}
        <nav className="navbar">

          <NavLink to="/">Home</NavLink>

          <NavLink to="/employees">Employees</NavLink>

          <NavLink to="/departments">Departments</NavLink>

          <NavLink to="/register">Register</NavLink>

          <NavLink to="/contact">Contact</NavLink>

        </nav>

        {/* ROUTES */}
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/employees" element={<Employees />} />

          <Route path="/departments" element={<Departments />} />

          <Route path="/register" element={<Register />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/login" element={<Login />} />

        </Routes>

        {/* FOOTER */}
        <footer>
          <p>© 2026 Employee Management System</p>
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;