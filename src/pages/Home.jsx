import { useNavigate } from "react-router-dom";

import hrImage from "../assets/hr.jpg";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home-page">

      <section className="hero-section">

        <div className="hero-text">

          <h1>Manage Your Employees Smarter</h1>

          <p>
            Organize employees, departments, and positions
            with a modern and professional management system.
          </p>

          <button
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>

        </div>

        <div className="hero-image">
          <img src={hrImage} alt="HR Management" />
        </div>

      </section>

      <section className="features">

        <div className="feature-card">

          <h3>Employee Management</h3>

          <p>
            Add, edit, delete, and manage employee
            information easily and professionally.
          </p>

        </div>

        <div className="feature-card">

          <h3>Department Tracking</h3>

          <p>
            Organize departments and employee positions.
          </p>

        </div>

        <div className="feature-card">

          <h3>Analytics & Reports</h3>

          <p>
            View reports and employee management insights.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Home;