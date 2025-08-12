import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faUser } from '@fortawesome/free-solid-svg-icons';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './login.css';

function Login() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const getDetails = JSON.parse(localStorage.getItem("user") || "[]");

    const matchedUser = getDetails.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      toast.success("Login Successfully👌👌");
      localStorage.setItem("currentUser", JSON.stringify(matchedUser));
      navigate('/dashboard');
    } else {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className='loginContainer d-flex align-items-center'>
      <div className="loginCard p-4 rounded shadow">
        <form onSubmit={handleSubmit}>
          <h2 className="mb-4 text-center text-primary">Account Login</h2>

          <div className="mb-3 input-group">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faUser} />
            </span>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              placeholder="Email address"
              required
            />
          </div>

          <div className="mb-3 input-group">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faLock} />
            </span>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              placeholder="Password"
              required
            />
          </div>

          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary">Login</button>
          </div>

          <div className="text-center">
            <small className='text-light'>
              New Account?
              <NavLink to="/register" className="mx-2">Register</NavLink>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
