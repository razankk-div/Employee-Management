import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  function handleLogin(e) {

    e.preventDefault();

    navigate("/employees");
  }

  return (
    <div className="login-page">

      <div className="login-box">

        <div className="login-left">

          <h1>Welcome Back</h1>

          <p>
            Login to manage employees,
            departments, and company data.
          </p>

        </div>

        <div className="login-right">

          <form
            className="login-form"
            onSubmit={handleLogin}
          >

            <h2>Sign In</h2>

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button type="submit">
              Login
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;