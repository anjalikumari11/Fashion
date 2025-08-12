import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import './login.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Register() {
  const navigate = useNavigate();
  const userDetails = {
    name: "",
    email: "",
    password: "",
    phone: ""
  };

  const [data, setData] = useState(userDetails);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (data.name == "" || data.email == "" || data.password == "" || data.phone == "") {
      toast.warn("Please Enter Detail!");
    }
    else {
      const getData = JSON.parse(localStorage.getItem("user") || "[]");
      let arr = [];
      arr = [...getData];
      arr.push(data)
      localStorage.setItem("user", JSON.stringify(arr));
      toast.success("Register Successfully");
      navigate('/login');
    }
  };

  return (
    <div className='loginContainer registerResponsive'>
      <div className="col-md-6 py-5 loginCard">
        <form className="p-4 rounded" onSubmit={handleSubmit}>
          <h2 className="mb-4 text-center text-primary">Account Register</h2>

          <div className="mb-3 input-group">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faUser} />
            </span>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="UserName"
              onChange={handleInput}
              required
            />
          </div>

          <div className="mb-3 input-group">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Email address"
              onChange={handleInput}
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
              className="form-control"
              placeholder="Password"
              onChange={handleInput}
              required
            />
          </div>

          <div className="mb-3 input-group">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faPhone} />
            </span>
            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="Phone no."
              onChange={handleInput}
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Register</button>
          </div>
          <div className='py-2'>
            <h6 className='text-light'>Already have an account? <NavLink to="/login" className="mx-2">Login</NavLink></h6>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
