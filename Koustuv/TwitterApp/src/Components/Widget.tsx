import React from "react";
import { postRoute } from "../utils/AppConstants";
import { Link, useNavigate } from "react-router-dom";

const Widget = () => {
  const navigate = useNavigate();

  const postData = () => {
    navigate('/upload');
  };

  return (
    <>
      <div className="widgets" style={{ position: 'sticky',width:"-35%" ,marginLeft:"150px"}}>
        <div className="widgets__input">
          <input type="text" placeholder="Search Socio-Connect" />
        </div>

        <div className="widgets__widgetContainer">
          <h2>What's on your mind...</h2>
          <button onClick={postData} className="tweetBox__tweetButton2">Create Post</button>
        </div>

        
        <div className="widgets__widgetContainer">
          <h2>Trending</h2>
          <div className="trendingOptions">
          <Link to="/tech" style={{ color: 'black', textDecoration: 'none' }}>
            <div className="trendingOption">
             <i className="fal fa-cricket"></i>
             <span>Technology</span>
            </div>
          </Link>

          <Link to="/sport" style={{ color: 'black', textDecoration: 'none' }}>
            <div className="trendingOption">
             <i className="fal fa-cricket"></i>
             <span>Sports</span>
            </div>
          </Link>
          <Link to="/entertain" style={{ color: 'black', textDecoration: 'none' }}>
            <div className="trendingOption">
              <i className="fa-solid fa-film"></i>
              <span>Bollywood</span>
            </div>
            </Link>
            <Link to="/entertainh" style={{ color: 'black', textDecoration: 'none' }}>
            <div className="trendingOption">
              <i className="fa-solid fa-film"></i>
              <span>Hollywood</span>
            </div>
            </Link>
          </div>
        </div>
        <div className="widgets__widgetContainer">
          <h2>#Sponsored</h2>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJv4gjyBzn0t4av5IBQRg6zPpVNMsyxXVKF66JEuVS-A&s" style={{height:100,width:200}}></img>

        </div>
      </div>
    </>
  );
};

export default Widget;
