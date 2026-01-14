import React, { useEffect } from "react";
import Posts from "./Posts";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { tweetRoute } from "../utils/AppConstants";
import Tweets from "./Tweets";

const TweetBox = () => {


const go = () => {
  window.location.reload();
}

// useEffect(() => {
// }, [go]);

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleError = (errors: any) => {
    console.log(errors);
  };

  // const post = localStorage.getItem("post");
  // var postId: number;
  // var postObj: any;
  // if (post) {
  //   postObj = JSON.parse(post);
  //   postId = postObj.id;
  // }

  const onPost = (e: any) => {
    const formData = new FormData();
    // formData.append("file", e.image[0]);
    formData.append("text", e.text);
    // formData.append("userId", e.userId);
    // formData.append("postedBy", e.postedBy);
    formData.append("userId", localStorage.getItem("ID")!);
    console.log(e);

    // if (post) {
    //     const postObj = JSON.parse(post)
    //     postId= postObj.id;
    // }
    fetch(tweetRoute, {
      method: "POST",
      body: formData,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "*",
        "Access-Control-Allow-Headers": "*",
      },
    }).then((response: any) => {
      if (response.ok) {
        // alert("You just made a tweet!")
        // localStorage.removeItem("post");
      } else {
        alert("Attempt to tweet failed!");
      }
      navigate("/dashboard");
    });
  };

  return (
    <>
      <div className="feed" style={{width:"200%", color: ""}}>
      <div className="feed__header">
                    <h2 style={{ color: "#377dac" ,fontStyle:"italic"}}>SOCIO-CONNECT</h2>
                    <p className="subtitle" style={{marginLeft:"200px",fontFamily:"'Courier New', Courier, monospace", fontSize:"1em",fontStyle:"italic"}}>where people connect...</p>
                </div>

        {/* <!-- tweetbox starts --> */}
        <div className="tweetBox">
          <form onSubmit={handleSubmit(onPost, handleError)}>
            <div className="tweetbox__input">
              <img
                src="https://i.pinimg.com/originals/a6/58/32/a65832155622ac173337874f02b218fb.png"
                alt=""
              />
              
              <input
                {...register("text", {
                  maxLength: {
                    value: 255,
                    message: "Maximum length is 255",
                  },
                  
                })}
                placeholder="Shoot your thoughts!!"
                type="text"
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              />
            </div>
            <button type="submit" className="tweetBox__tweetButton" onClick={()=>{go()}}>Shoot</button>
          </form>
        </div>
        <Posts />
        <div className="tweetBox__tweets" style={{display:"flex"}}>
        <Tweets />
        </div>
      </div>
    </>
  );
};

export default TweetBox;
