import React, { useState, useEffect } from 'react';
import { imageRoute, postRoute } from '../utils/AppConstants';
import axios from 'axios';
import Posts from './Posts';
import SideBar from './SideBar';
import TweetBox from './TweetBox';
import Widget from './Widget';
import './Dashboard.css';

const Dashboard = () => {
  

  return (
    <div className='body'>
      
      <TweetBox />
      <Widget />
      
    </div>
  );
};

export default Dashboard;


  

  // console.log(postRoute+`/${storedData}`);

  // const  {data} = await axios.post(postRoute+`/${storedData}`);

  // if(data===''){
  //   console.log("No data found")
  // }
  // else{
  //   console.log(data)
  // }


//   return (
//     <div className='body'>
      
//       <SideBar />
//       <TweetBox />
//       <Widget />
     
//       </div>
    
//   )
// }

// export default Dashboard
