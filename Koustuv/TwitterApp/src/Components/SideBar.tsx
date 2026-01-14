import React from 'react';
import { Link } from 'react-router-dom';

const SideBar = () => {
  return (
    <>
      <div className="sidebar" style={{ position: 'fixed', padding: "10px",width:"25%" }}>
        <Link to="/"style={{textDecoration:"none",color:"#377dac"}}>
          <i className="fa-regular fa-user" style={{ fontSize: "2rem" ,margin:'20px 0'}}></i>
        </Link>
        <Link to="/dashboard" style={{textDecoration:"none",color:"#377dac"}}>
        <div className="sidebarOption active">
          <i className="fa-solid fa-house"></i>
          <h2 style={{margin:'20px',fontSize: "1rem"}}>Home</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
        </div>
        </Link>

        <Link to="/news" style={{textDecoration:"none",color:"#377dac"}}> 
          <div className="sidebarOption" style={{ margin: '20px 0' }}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <h2 style={{margin:'20px',fontSize: "1rem" }}>News</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </div>
        </Link>

        <Link to="/message" style={{textDecoration:"none",color:"#377dac"}}>
          <div className="sidebarOption" style={{ margin: '20px 0' }}>
            <i className="fa-solid fa-envelope"></i>
            <h2 style={{margin:'20px',fontSize: "1rem" }}>Discord</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </div>
        </Link>
        {/* <Link to="/chat"> 
          <div className="sidebarOption" style={{ margin: '20px 0' }}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <h2 style={{margin:'20px',fontSize: "1.5rem" }}>Message</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </div>
        </Link> */}

        

        <Link to="/profile"style={{textDecoration:"none",color:"#377dac"}}>
          <div className="sidebarOption" style={{ margin: '20px 0' }}>
            <i className="fa-solid fa-user"></i>
            <h2 style={{margin:'20px',fontSize: "1rem" }}>Profile</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </div>
        </Link>
        <Link to="/friends" style={{textDecoration:"none",color:"#377dac"}}>
          <div className="sidebarOption" style={{ margin: '20px 0' }}>
          <i className="fas fa-user-friends"></i>
            <h2 style={{margin:'20px',fontSize: "1rem" }}>Find Friends</h2>
          <i className="fa fa-angle-double-right" aria-hidden="true"></i>
          </div>
        </Link>
        <Link to="/profile">
        <button className="sidebar__tweet">UPDATE PROFILE</button>
        </Link>
      </div>
    </>
  );
};

export default SideBar;
