import { ToastContainer, ToastOptions, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import { loginRoute } from '../utils/AppConstants';
import { useState } from "react";
// import './messagecom.css'

const LoginComponent = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: '',
    pass: ''
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const name = values.name;
    const pass = values.pass;

    if (handleValidate()) {
      try {
        const { data } = await axios.post(loginRoute, { name, pass });
        if (!data) {
          toast.error("Invalid username or password");
        } else {
          localStorage.setItem('ID', data.id);
          localStorage.setItem('username', data.name);
          // console.log(localStorage.getItem('username')); // Save username to local storage
          navigate('/dashboard');
        }
      } catch (error) {
        console.error('Login failed:', error);
        toast.error('Login failed. Please try again.');
      }
    }
  };

  const toastOptions: ToastOptions = {
    theme: "dark",
    draggable: true,
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
  };

  const handleValidate = () => {
    const { pass, name } = values;
    if (pass === "" && name === "") {
      toast.warning("Please Fill this up to login");
      return false;
    }
    if (pass === "" || name === "") {
      if (pass === "")
        toast.warning("Please enter the password", toastOptions);
      if (name === "")
        toast.warning("Please enter the username", toastOptions);
      return false;
    }
    return true;
  };

  return (
    <div>
      <section className="vh-100" style={{ backgroundColor: "white" ,marginLeft:"-590px"}}>
        <div className="container py-5 h-100" style={{marginRight:"1500px",width:"100%"}}>
          <div className="row d-flex justify-content-center align-items-center h-50 w-100">
            <div className="col col-xl-1000">
              <div className="card" style={{ borderRadius: "1rem" }}>
                <div className="row g-0" style={{ height: "450px" }}>
                  <div className="col-md-6 col-lg-5 d-none d-md-block" style={{ height: "100%" }}>
                    <img
                      src="https://images-platform.99static.com//zZYIVlZ4GdMO8V2sC6ZVU9QUPuA=/254x237:1781x1764/fit-in/500x500/99designs-contests-attachments/130/130752/attachment_130752608"
                      alt="login form"
                      className="img-fluid"
                      style={{ borderRadius: "1rem 0 0 1rem", height: "100%" }}
                    />
                  </div>
                  <div className="col-md-4  col-lg-7 gx-4 d-flex align-items-center" >
                    <div className="card-body text-cyan" style={{ height: "100%" }} >
                      <form>
                        <div className="d-flex align-items-center mb-3 "  >
                        <i
                      className="fas fa-cubes fa-2x me-3"
                      style={{ color: "#377dac" }}
                    />
                          <span className="h1 fw-bold mb-0" style={{ color: "#377dac",fontStyle:"italic" }}>SOCIO-CONNECT</span>
                        </div>
                        <h5
                          className="fw-normal mb-1 pb-3"
                          style={{ letterSpacing: 1, color: "#377dac" }}
                        >
                          Sign into your account
                        </h5>
                        <div className="form-outline mb-1">
                          <input
                            type="text"
                            id="form2Example17"
                            className="form-control"
                            onChange={(e) => setValues({ ...values, name: e.target.value })}
                          />
                          <label className="form-label" htmlFor="form2Example17">
                            User Name
                          </label>
                        </div>
                        <div className="form-outline mb-1">
                          <input
                            type="password"
                            id="form2Example27"
                            className="form-control "
                            onChange={(e) => setValues({ ...values, pass: e.target.value })}
                          />
                          <label className="form-label" htmlFor="form2Example27">
                            Password
                          </label>
                        </div>
                        <div className="pt-1 mb-3">
                          <button
                            className="btn btn-dark btn-lg btn-block"
                            type="button" onClick={(e) => handleSubmit(e)}
                            style={{ backgroundColor: "#377dac", color: "white" }}
                          >
                            Login
                          </button>
                        </div>
                        <p className="mb-1 pb-lg-2" style={{ color: "#377dac" }}>
                          Don't have an account?{" "}
                          <a href="/register" style={{ color: "#377dac" }}>
                            Register here
                          </a>
                        </p>
                        <a href="#!" className="small text-muted" style={{ color: "#377dac" }}>
                          Terms of use.
                        </a>
                        <a href="#!" className="small text-muted" style={{ color: "#377dac" }}>
                          Privacy policy
                        </a>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ToastContainer />
    </div>
  );
};

export default LoginComponent;
