import React, { useState } from 'react'

import { ToastContainer, ToastOptions, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import { loginRoute, registerRoute } from '../utils/AppConstants';

const Register = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState(
    {
      name: '',
      pass: ''
    }
  )

  // const show=()=> {
  //  console.log(values);
  // }


  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const name = values.name
    const pass = values.pass

      if (handleValidate()) {
    
        const { status } = await axios.post(registerRoute, {
            name,
            pass,
        });
        console.log(status);
        if (status === 200) {
            // API call was successful
            alert('User registered successfully');
            navigate('/');
        } else {
            // Handle error cases
            toast.error("Invalid username or password");
        }
        // if(data.status===true){
        //   localStorage.setItem('jwt',data.token)
        //   sessionStorage.setItem('chat-app-user', JSON.stringify(data.user));
        //   navigate('/');
        // }
      }
    }

      const toastOptions:ToastOptions = {
        theme: "dark",
        draggable: true,
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
      };

      
      const handleValidate = () => {
        const { pass, name } = values;
        // console.log(password , username)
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
        //  if (username.length < 4) {
        //   toast.error("Username must be atleast of 4 character long", toastOptions);
        //   return false;
        // } else if (password.length < 8) {
        //   toast.error("Password must be 8 character long", toastOptions);
        //   return false;
        // }
        return true;
      };
  return (
    <div>
 <section className="vh-100" style={{ backgroundColor: "white" ,marginLeft:"-590px"}}>
  <div className="container py-5 h-100"style={{marginRight:"1500px",width:"100%"}}>
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col col-xl-10">
        <div className="card" style={{ borderRadius: "1rem" ,marginLeft:"80px",marginTop:"-110px"}}>
          <div className="row g-0"  style={{ height: "480px" }}>
            <div className="col-md-6 col-lg-5 d-none d-md-block"style={{ height: "100%" }}>
              <img
                src="https://images-platform.99static.com//zZYIVlZ4GdMO8V2sC6ZVU9QUPuA=/254x237:1781x1764/fit-in/500x500/99designs-contests-attachments/130/130752/attachment_130752608"
                alt="login form"
                className="img-fluid"
                style={{ borderRadius: "1rem 0 0 1rem", height: "100%"}}
              />
            </div>
            <div className="col-md-6 col-lg-7 d-flex align-items-center">
              <div className="card-body p-4 p-lg-5 text-black">
                <form>
                  <div className="d-flex align-items-center mb-3 pb-1">
                    <i
                      className="fas fa-cubes fa-2x me-3"
                      style={{ color: "#377dac" }}
                    />
                    <span className="h1 fw-bold " style={{ color: "#377dac",fontStyle:"italic" }}>SOCIO-CONNECT</span>
                  </div>
                  <h5
                    className="fw-normal mb-3 pb-3"
                    style={{ letterSpacing: 1 ,color:"#377dac"}}
                  >
                    Sign up your account
                  </h5>
                  <div className="form-outline mb-4">
                    <input
                      type="text"
                      id="form2Example17"
                      className="form-control form-control-lg"
                      onChange={(e) => setValues({...values, name: e.target.value})}
                    />
                    <label className="form-label" htmlFor="form2Example17" style={{color:"#377dac"}}>
                      User Name
                    </label>
                  </div>
                  <div className="form-outline mb-4">
                    <input
                      type="password"
                      id="form2Example27"
                      className="form-control form-control-lg"
                      onChange={(e) => setValues({...values, pass: e.target.value})}
                    />
                    <label className="form-label" htmlFor="form2Example27"style={{color:"#377dac"}}>
                      Password
                    </label>
                  </div>
                  <div className="pt-1 mb-4">
                    <button
                      className="btn btn-dark btn-lg btn-block"
                      type="button" onClick={(e) => handleSubmit(e)}
                      style={{ backgroundColor: "#377dac", color: "white" }}
                    >
                      Sign Up 
                    </button>
                  </div>
                  <a href="#!" className="small text-muted"style={{color:"#377dac"}}>
                    Terms of use.
                  </a>
                
                  <a href="#!" className="small text-muted"style={{color:"#377dac"}}>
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
  )
}

export default Register
